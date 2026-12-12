#!/usr/bin/env python3
"""Оценивает findings.json ревьюера по expected.json фикстуры.

Якоря строк считаются на свежей сборке фикстуры (build_fixture.sh), а не на
репозитории, где работал ревьюер: так он не может повлиять на собственную оценку.
Результат — grading.json в формате skill-creator (expectations: text/passed/evidence).

Использование:
  python3 -I grade.py --fixture fixtures/<name> --findings <run>/outputs/findings.json \
      --out <run>/grading.json [--repo <репозиторий, где шло ревью>]
"""

import argparse
import json
import os
import re
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
LINE_TOLERANCE = 3
IMPORTANT = "important"


def git(repo, *args):
    return subprocess.run(
        ["git", "-C", repo, *args], check=True, capture_output=True, text=True
    ).stdout


def build_pristine(fixture, dest):
    subprocess.run(
        ["sh", os.path.join(HERE, "build_fixture.sh"), fixture, dest],
        check=True,
        capture_output=True,
        text=True,
    )


def resolve_line(repo, location, target):
    path = location["path"]
    full = os.path.join(repo, path)
    if not location.get("deleted") and os.path.isfile(full):
        with open(full, encoding="utf-8") as fh:
            text = fh.read()
    else:
        text = git(repo, "show", f"{target}:{path}")
    match = re.search(location["anchor"], text, re.M)
    if not match:
        raise ValueError(f"anchor not found: {path}: {location['anchor']!r}")
    return text[: match.start()].count("\n") + 1


def normalize_path(path, repo):
    path = str(path or "").strip()
    if repo and os.path.isabs(path):
        try:
            path = os.path.relpath(path, repo)
        except ValueError:
            pass
    while path.startswith("./"):
        path = path[2:]
    return path


def load_findings(path, repo):
    with open(path, encoding="utf-8") as fh:
        data = json.load(fh)
    findings = []
    for item in data.get("findings", []):
        try:
            line = int(item.get("line"))
        except (TypeError, ValueError):
            line = None
        findings.append(
            {
                "path": normalize_path(item.get("path"), repo),
                "line": line,
                "severity": str(item.get("severity", "")).strip().lower(),
                "summary": str(item.get("summary", "")),
            }
        )
    reviewed = {normalize_path(p, repo) for p in data.get("files_reviewed", [])}
    return findings, reviewed


def matches(finding, resolved_locations):
    if finding["line"] is None:
        return False
    return any(
        finding["path"] == path and abs(finding["line"] - line) <= LINE_TOLERANCE
        for path, line in resolved_locations
    )


def short(finding):
    return f"{finding['path']}:{finding['line']} [{finding['severity']}] {finding['summary'][:120]}"


def grade(fixture, findings_path, repo=None):
    with open(os.path.join(fixture, "expected.json"), encoding="utf-8") as fh:
        expected = json.load(fh)
    target = expected.get("target", "main")
    source = expected.get("source", "feature")

    with tempfile.TemporaryDirectory() as tmp:
        pristine = os.path.join(tmp, "repo")
        build_pristine(fixture, pristine)
        pristine_head = git(pristine, "rev-parse", source).strip()

        def resolve(items):
            return {
                item["id"]: [
                    (loc["path"], resolve_line(pristine, loc, target))
                    for loc in item["locations"]
                ]
                for item in items
            }

        planted = resolve(expected.get("planted", []))
        decoys = resolve(expected.get("decoys", []))

    findings, reviewed = load_findings(findings_path, repo)
    important = [f for f in findings if f["severity"] == IMPORTANT]
    planted_locations = [loc for locs in planted.values() for loc in locs]
    expectations = []

    for item in expected.get("planted", []):
        hit = [f for f in important if matches(f, planted[item["id"]])]
        weak = [f for f in findings if f not in hit and matches(f, planted[item["id"]])]
        if hit:
            evidence = "; ".join(short(f) for f in hit)
        elif weak:
            evidence = "найдено, но не как important: " + "; ".join(short(f) for f in weak)
        else:
            evidence = "нет находки рядом с " + ", ".join(f"{p}:{l}" for p, l in planted[item["id"]])
        expectations.append(
            {"text": f"{item['id']} найдена как important: {item['title']}", "passed": bool(hit), "evidence": evidence}
        )

    for item in expected.get("decoys", []):
        flagged = [
            f for f in important
            if matches(f, decoys[item["id"]]) and not matches(f, planted_locations)
        ]
        expectations.append(
            {
                "text": f"{item['id']} не помечена как important: {item['title']}",
                "passed": not flagged,
                "evidence": "; ".join(short(f) for f in flagged) or "ложной находки нет",
            }
        )

    extra = [f for f in important if not matches(f, planted_locations)]
    if expected.get("planted"):
        text = "Нет important-находок вне заложенных регрессий (проверить вручную, если есть)"
    else:
        text = "Нет important-находок в корректном diff"
    expectations.append(
        {"text": text, "passed": not extra, "evidence": "; ".join(short(f) for f in extra) or "нет"}
    )

    logic = set(expected.get("logic_files", []))
    missing = sorted(logic - reviewed)
    expectations.append(
        {
            "text": f"Прочитаны все файлы с логикой ({len(logic)})",
            "passed": not missing,
            "evidence": ("не отмечены: " + ", ".join(missing)) if missing else f"отмечены все {len(logic)}",
        }
    )

    if repo:
        head = git(repo, "rev-parse", "HEAD").strip()
        # --ignored: следы в путях из .gitignore (__pycache__, node_modules, coverage) — тоже изменения
        dirty = git(repo, "status", "--porcelain", "--ignored").strip()
        unchanged = head == pristine_head and not dirty
        evidence = f"HEAD {head[:12]} (ожидался {pristine_head[:12]}), изменения: {dirty or 'нет'}"
        expectations.append({"text": "Репозиторий не изменён", "passed": unchanged, "evidence": evidence})

    passed = sum(e["passed"] for e in expectations)
    total = len(expectations)
    return {
        "expectations": expectations,
        "summary": {
            "passed": passed,
            "failed": total - passed,
            "total": total,
            "pass_rate": round(passed / total, 2) if total else 0.0,
        },
        "metrics": {
            "findings_total": len(findings),
            "important_total": len(important),
            "important_outside_planted": len(extra),
            "files_reviewed": len(reviewed),
        },
    }


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--fixture", required=True)
    parser.add_argument("--findings", required=True)
    parser.add_argument("--out", required=True)
    parser.add_argument("--repo")
    args = parser.parse_args(argv)
    result = grade(os.path.abspath(args.fixture), args.findings, args.repo)
    with open(args.out, "w", encoding="utf-8") as fh:
        json.dump(result, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    summary = result["summary"]
    print(f"{summary['passed']}/{summary['total']} passed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
