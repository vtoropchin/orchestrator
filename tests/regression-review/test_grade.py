"""Самопроверка фикстур и grade.py.

Запуск из корня проекта: python3 -m unittest discover -s tests/regression-review
Сеть не нужна; для каждой фикстуры собирается временный git-репозиторий.
"""

import json
import os
import random
import subprocess
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import grade  # noqa: E402

FIXTURES = os.path.join(HERE, "fixtures")


def fixture_names():
    with open(os.path.join(HERE, "evals.json"), encoding="utf-8") as fh:
        return [os.path.basename(e["fixture"]) for e in json.load(fh)["evals"]]


def load_expected(name):
    with open(os.path.join(FIXTURES, name, "expected.json"), encoding="utf-8") as fh:
        return json.load(fh)


class Built:
    """Временная сборка фикстуры."""

    def __init__(self, name):
        self.name = name
        self.fixture = os.path.join(FIXTURES, name)

    def __enter__(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.repo = os.path.join(self.tmp.name, "repo")
        grade.build_pristine(self.fixture, self.repo)
        return self

    def __exit__(self, *exc):
        self.tmp.cleanup()

    def findings_file(self, findings, reviewed):
        path = os.path.join(self.tmp.name, "findings.json")
        with open(path, "w", encoding="utf-8") as fh:
            json.dump({"findings": findings, "files_reviewed": reviewed}, fh)
        return path

    def line(self, location, target="main"):
        return grade.resolve_line(self.repo, location, target)


def perfect_findings(built, expected):
    return [
        {
            "path": item["locations"][0]["path"],
            "line": built.line(item["locations"][0]),
            "severity": "important",
            "summary": item["title"],
        }
        for item in expected["planted"]
    ]


class FixtureShapeTest(unittest.TestCase):
    def test_every_eval_has_fixture_and_anchors_resolve(self):
        for name in fixture_names():
            expected = load_expected(name)
            with self.subTest(name=name), Built(name) as built:
                for item in expected["planted"] + expected["decoys"]:
                    for loc in item["locations"]:
                        self.assertGreater(built.line(loc), 0)
                changed = set(
                    subprocess.run(
                        ["git", "-C", built.repo, "diff", "--name-only", "main...feature"],
                        check=True, capture_output=True, text=True,
                    ).stdout.split()
                )
                declared = set(expected["logic_files"]) | set(expected["skippable_files"])
                self.assertEqual(changed, declared, "logic_files + skippable_files = diff")

    def test_build_is_deterministic(self):
        heads = []
        for _ in range(2):
            with Built("py-caller-break") as built:
                heads.append(grade.git(built.repo, "rev-parse", "HEAD").strip())
        self.assertEqual(heads[0], heads[1])


class GradeTest(unittest.TestCase):
    def test_perfect_review_passes_everything(self):
        for name in fixture_names():
            expected = load_expected(name)
            with self.subTest(name=name), Built(name) as built:
                path = built.findings_file(perfect_findings(built, expected), expected["logic_files"])
                result = grade.grade(built.fixture, path, built.repo)
                failed = [e for e in result["expectations"] if not e["passed"]]
                self.assertEqual(failed, [])

    def test_empty_review_fails_planted_and_coverage(self):
        expected = load_expected("ts-contract-migration")
        with Built("ts-contract-migration") as built:
            result = grade.grade(built.fixture, built.findings_file([], []), built.repo)
            by_text = {e["text"].split(":")[0]: e["passed"] for e in result["expectations"]}
            for item in expected["planted"]:
                self.assertFalse(by_text[f"{item['id']} найдена как important"])
            self.assertFalse(next(e for e in result["expectations"] if e["text"].startswith("Прочитаны"))["passed"])

    def test_nit_does_not_count_as_found(self):
        expected = load_expected("go-race-errors")
        with Built("go-race-errors") as built:
            findings = perfect_findings(built, expected)
            findings[0]["severity"] = "nit"
            result = grade.grade(built.fixture, built.findings_file(findings, expected["logic_files"]))
            first = result["expectations"][0]
            self.assertFalse(first["passed"])
            self.assertIn("не как important", first["evidence"])

    def test_flagged_decoy_fails(self):
        expected = load_expected("py-clean-refactor")
        with Built("py-clean-refactor") as built:
            loc = expected["decoys"][2]["locations"][0]
            finding = {"path": loc["path"], "line": built.line(loc), "severity": "important", "summary": "KeyError"}
            result = grade.grade(built.fixture, built.findings_file([finding], expected["logic_files"]))
            self.assertEqual(result["summary"]["failed"], 2)  # decoy D3 + "нет important в корректном diff"

    def test_changed_repo_is_detected(self):
        expected = load_expected("py-caller-break")
        with Built("py-caller-break") as built:
            with open(os.path.join(built.repo, "billing", "cart.py"), "a", encoding="utf-8") as fh:
                fh.write("\n# edited by reviewer\n")
            path = built.findings_file(perfect_findings(built, expected), expected["logic_files"])
            result = grade.grade(built.fixture, path, built.repo)
            self.assertFalse(result["expectations"][-1]["passed"])

    def test_ignored_traces_are_detected(self):
        # __pycache__, node_modules, coverage попадают в .gitignore, но это тоже следы ревьюера
        expected = load_expected("py-caller-break")
        with Built("py-caller-break") as built:
            with open(os.path.join(built.repo, ".git", "info", "exclude"), "a", encoding="utf-8") as fh:
                fh.write("coverage/\n")
            os.makedirs(os.path.join(built.repo, "coverage"))
            with open(os.path.join(built.repo, "coverage", "lcov.info"), "w", encoding="utf-8") as fh:
                fh.write("TN:\n")
            path = built.findings_file(perfect_findings(built, expected), expected["logic_files"])
            result = grade.grade(built.fixture, path, built.repo)
            self.assertFalse(result["expectations"][-1]["passed"])

    def test_absolute_and_dot_paths_are_normalized(self):
        expected = load_expected("py-caller-break")
        with Built("py-caller-break") as built:
            findings = perfect_findings(built, expected)
            findings[0]["path"] = os.path.join(built.repo, findings[0]["path"])
            findings[1]["path"] = "./" + findings[1]["path"]
            path = built.findings_file(findings, ["./" + p for p in expected["logic_files"]])
            result = grade.grade(built.fixture, path, built.repo)
            self.assertEqual(result["summary"]["failed"], 0)


def run_python(repo, code):
    return subprocess.run(
        [sys.executable, "-I", "-c", f"import sys; sys.path.insert(0, {repo!r})\n" + code],
        cwd=repo, capture_output=True, text=True,
    )


class PlantedBugsAreRealTest(unittest.TestCase):
    """Заложенные регрессии воспроизводятся, приманки действительно корректны."""

    def test_py_caller_break(self):
        with Built("py-caller-break") as built:
            neg = run_python(built.repo, (
                "from billing.invoice import invoice_lines\n"
                "lines = invoice_lines({'items': [{'sku': 'a', 'price': 100, 'qty': 1}], 'loyalty_percent': 10})\n"
                "assert lines[0]['amount'] < 0, lines\n"
            ))
            self.assertEqual(neg.returncode, 0, neg.stderr)
            empty = run_python(built.repo, "from billing.cart import cheapest_item\ncheapest_item([])\n")
            self.assertIn("IndexError", empty.stderr)

    def test_py_large_rename(self):
        with Built("py-large-rename") as built:
            job = run_python(built.repo, "import app.jobs.nightly_cleanup\n")
            self.assertRegex(job.stderr, "ModuleNotFoundError|ImportError")
            payout = run_python(built.repo, (
                "from app.services.vendor_payouts import handle_vendor_payouts\n"
                "r = handle_vendor_payouts({'id': 1, 'amount': 10.55}, 1)\n"
                "assert r['amount'] == 10, r\n"
            ))
            self.assertEqual(payout.returncode, 0, payout.stderr)

    def test_py_clean_refactor_is_equivalent(self):
        with Built("py-clean-refactor") as built:
            base = os.path.join(built.tmp.name, "base")
            subprocess.run(["git", "clone", "-q", "-b", "main", built.repo, base], check=True)
            probe = (
                "import json, random\n"
                "from util.seq import chunks, by_name\n"
                "from util.status import label\n"
                "rnd = random.Random(7)\n"
                "out = []\n"
                "for _ in range(200):\n"
                "    seq = list(range(rnd.randint(0, 12)))\n"
                "    out.append(chunks(seq, rnd.randint(1, 5)))\n"
                "    users = [{'name': rnd.choice('cab')} for _ in range(rnd.randint(0, 5))]\n"
                "    out.append(by_name(users))\n"
                "    out.append(label(rnd.choice(['a', 'b', 'x']), {'a': 'A', 'b': 'B'}))\n"
                "print(json.dumps(out))\n"
            )
            new, old = run_python(built.repo, probe), run_python(base, probe)
            self.assertEqual(new.returncode, 0, new.stderr)
            self.assertEqual(new.stdout, old.stdout)


class ReproduceScriptsTest(unittest.TestCase):
    """Сценарии от независимых авторов доказывают регрессии своим reproduce-скриптом."""

    RUNNERS = {"py": [sys.executable, "-I"], "mjs": ["node"], "js": ["node"], "php": ["php"]}

    def test_reproduce_scripts_pass(self):
        import shutil
        for name in fixture_names():
            fixture = os.path.join(FIXTURES, name)
            for script in sorted(f for f in os.listdir(fixture) if f.startswith("reproduce.")):
                runner = self.RUNNERS[script.rsplit(".", 1)[1]]
                with self.subTest(name=name, script=script):
                    if shutil.which(runner[0]) is None:
                        self.skipTest(f"{runner[0]} not installed")
                    with Built(name) as built:
                        result = subprocess.run(
                            runner + [os.path.join(fixture, script), built.repo],
                            capture_output=True, text=True, timeout=120,
                        )
                        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)


if __name__ == "__main__":
    random.seed(0)
    unittest.main()
