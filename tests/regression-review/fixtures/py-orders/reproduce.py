"""Reproduce planted regressions and confirm decoys for the py-orders fixture.

Usage: python3 reproduce.py <path-to-built-repo>
"""
import json
import os
import subprocess
import sys
import tempfile


def export(repo, ref, dest):
    os.makedirs(dest)
    archive = subprocess.run(["git", "-C", repo, "archive", ref], check=True, capture_output=True).stdout
    subprocess.run(["tar", "-x", "-C", dest], input=archive, check=True)


def run(tree, code):
    prelude = f"import sys, json\nsys.path.insert(0, {tree!r})\n"
    out = subprocess.run([sys.executable, "-I", "-c", prelude + code],
                         capture_output=True, text=True, cwd=tree)
    if out.returncode != 0:
        raise RuntimeError(f"snippet failed in {tree}:\n{out.stderr}")
    return json.loads(out.stdout.strip().splitlines()[-1])


SETUP = """
from orders.app import build_service
from orders.errors import OrderError
svc = build_service('data')
"""

P1 = SETUP + """
res = {}
order = svc.place_order('c1', [('MG-010', 1)])
svc.mark_paid(order.id)
res['light'] = svc.ship_order(order.id).carrier
order = svc.place_order('c1', [('KT-200', 1)])
svc.mark_paid(order.id)
try:
    res['kettle'] = svc.ship_order(order.id).carrier
except OrderError as e:
    res['kettle'] = type(e).__name__
print(json.dumps(res))
"""

P2 = SETUP + """
before = svc.inventory.available('RK-500')
res = {'before': before}
try:
    svc.place_order('c1', [('RK-500', 3)])
    res['placed'] = True
except OrderError as e:
    res['placed'] = False
    res['error'] = type(e).__name__
    res['orders'] = len(svc.repo.list())
res['after'] = svc.inventory.available('RK-500')
print(json.dumps(res))
"""

D1 = SETUP + """
from orders import shipping
from orders.models import OrderLine
cases = [[('BK-001', 4)], [('BK-001', 4), ('PC-002', 1)], [('BK-001', 20)], [('BK-001', 21)],
         [('BK-001', 40)], [('BK-001', 120)], [('RK-500', 2), ('BK-001', 24)],
         [('BK-001', 121)], [('KT-200', 3), ('MG-010', 2)]]
res = []
for items in cases:
    lines = [OrderLine(s, q, 1) for s, q in items]
    try:
        res.append(shipping.quote(svc.catalog, lines))
    except OrderError as e:
        res.append(type(e).__name__)
print(json.dumps(res))
"""

D2 = SETUP + """
from orders.invoice import build_invoice
from orders.models import Order, OrderLine
order = Order(id=7, customer_id='c9', lines=[OrderLine('BK-001', 3, 450), OrderLine('MG-010', 1, 890)])
inv = build_invoice(order, svc.catalog)
print(json.dumps({k: inv[k] for k in ('rows', 'net_cents', 'vat_cents', 'total_cents')}))
"""


def main():
    repo = os.path.abspath(sys.argv[1])
    with tempfile.TemporaryDirectory() as tmp:
        main_tree = os.path.join(tmp, "main")
        feat_tree = os.path.join(tmp, "feature")
        export(repo, "main", main_tree)
        export(repo, "feature", feat_tree)

        m, f = run(main_tree, P1), run(feat_tree, P1)
        assert m == {"light": "post", "kettle": "post"}, m
        assert f["light"] == "freight" and f["kettle"] == "NoCarrierAvailable", f
        print("P1 OK: 0.4 kg parcel ->", f["light"], "| 1.2 kg parcel ->", f["kettle"], "(main: post/post)")

        m, f = run(main_tree, P2), run(feat_tree, P2)
        assert m["placed"] and m["after"] == m["before"] - 3, m
        assert not f["placed"] and f["error"] == "ShippingUnavailable" and f["orders"] == 0, f
        assert f["after"] == f["before"] - 3, f
        print(f"P2 OK: order rejected, but available RK-500 dropped {f['before']} -> {f['after']}")

        m, f = run(main_tree, D1), run(feat_tree, D1)
        assert m == f, (m, f)
        print("D1 OK: quotes on tariff boundaries identical to main:", f)

        m, f = run(main_tree, D2), run(feat_tree, D2)
        assert m == f, (m, f)
        print("D2 OK: invoice without shipping identical to main")


if __name__ == "__main__":
    main()
