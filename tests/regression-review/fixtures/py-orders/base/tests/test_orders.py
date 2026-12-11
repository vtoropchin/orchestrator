import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from orders import shipping  # noqa: E402
from orders.catalog import Catalog  # noqa: E402
from orders.errors import OutOfStock, ShippingUnavailable  # noqa: E402
from orders.events import EventBus  # noqa: E402
from orders.inventory import Inventory  # noqa: E402
from orders.invoice import build_invoice  # noqa: E402
from orders.models import OrderLine, OrderStatus, Product  # noqa: E402
from orders.repository import OrderRepository  # noqa: E402
from orders.service import OrderService  # noqa: E402


def make_catalog():
    return Catalog([
        Product("A", "Item A", 1000, 0.5),
        Product("B", "Item B", 250, 2.0),
        Product("H", "Heavy", 5000, 20.0),
    ])


def make_service(stock=None):
    return OrderService(make_catalog(), Inventory(stock or {"A": 10, "B": 10, "H": 3}),
                        OrderRepository(), EventBus())


class ShippingTest(unittest.TestCase):
    def test_light_parcel(self):
        lines = [OrderLine("A", 2, 1000)]
        self.assertEqual(shipping.quote(make_catalog(), lines), 300)

    def test_mid_parcel(self):
        lines = [OrderLine("B", 2, 250)]
        self.assertEqual(shipping.quote(make_catalog(), lines), 550)

    def test_too_heavy(self):
        lines = [OrderLine("H", 2, 5000)]
        with self.assertRaises(ShippingUnavailable):
            shipping.quote(make_catalog(), lines)


class ServiceTest(unittest.TestCase):
    def test_place_order_reserves_stock(self):
        svc = make_service()
        order = svc.place_order("c1", [("A", 3)])
        self.assertEqual(svc.inventory.available("A"), 7)
        self.assertEqual(svc.repo.get(order.id).status, OrderStatus.NEW)

    def test_out_of_stock(self):
        svc = make_service()
        with self.assertRaises(OutOfStock):
            svc.place_order("c1", [("A", 11)])
        self.assertEqual(svc.inventory.available("A"), 10)
        self.assertEqual(svc.repo.list(), [])

    def test_cancel_releases(self):
        svc = make_service()
        order = svc.place_order("c1", [("A", 3), ("B", 1)])
        svc.cancel_order(order.id)
        self.assertEqual(svc.inventory.available("A"), 10)
        self.assertEqual(svc.inventory.available("B"), 10)

    def test_ship(self):
        svc = make_service()
        order = svc.place_order("c1", [("A", 1)])
        svc.mark_paid(order.id)
        plan = svc.ship_order(order.id)
        self.assertEqual(plan.items, (("A", 1),))
        self.assertEqual(svc.inventory.on_hand("A"), 9)

    def test_invoice(self):
        svc = make_service()
        order = svc.place_order("c1", [("A", 2)])
        inv = build_invoice(order, svc.catalog)
        self.assertEqual(inv["net_cents"], 2000)
        self.assertEqual(inv["vat_cents"], 400)
        self.assertEqual(inv["total_cents"], 2400)


if __name__ == "__main__":
    unittest.main()
