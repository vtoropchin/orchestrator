import itertools


class OrderRepository:
    """In-memory storage; the production deployment swaps it for a DB-backed one."""

    def __init__(self):
        self._orders = {}
        self._ids = itertools.count(1)

    def next_id(self):
        return next(self._ids)

    def add(self, order):
        if order.id in self._orders:
            raise ValueError(f"duplicate order id {order.id}")
        self._orders[order.id] = order

    def get(self, order_id):
        return self._orders[order_id]

    def list(self, status=None):
        orders = sorted(self._orders.values(), key=lambda o: o.id)
        if status is not None:
            orders = [o for o in orders if o.status == status]
        return orders
