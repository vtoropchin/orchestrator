from . import shipping
from .errors import InvalidTransition, OrderError
from .fulfillment import plan_shipment
from .models import Order, OrderLine, OrderStatus


class OrderService:
    def __init__(self, catalog, inventory, repo, events):
        self.catalog = catalog
        self.inventory = inventory
        self.repo = repo
        self.events = events

    def _make_lines(self, items):
        lines = []
        for sku, qty in items:
            product = self.catalog.get(sku)
            if not product.active:
                raise OrderError(f"product {sku} is not sold anymore")
            lines.append(OrderLine(sku, qty, product.price_cents))
        return lines

    @staticmethod
    def _items(order):
        return [(line.sku, line.qty) for line in order.lines]

    def preview(self, items):
        lines = self._make_lines(items)
        return {
            "subtotal_cents": sum(line.total_cents for line in lines),
            "shipping_cents": shipping.quote(self.catalog, lines),
        }

    def place_order(self, customer_id, items):
        lines = self._make_lines(items)
        self.inventory.reserve_all((line.sku, line.qty) for line in lines)
        order = Order(
            id=self.repo.next_id(),
            customer_id=customer_id,
            lines=lines,
            shipping_cents=shipping.quote(self.catalog, lines),
        )
        self.repo.add(order)
        self.events.publish("order.placed", order_id=order.id)
        return order

    def mark_paid(self, order_id):
        order = self.repo.get(order_id)
        if order.status != OrderStatus.NEW:
            raise InvalidTransition(f"order {order_id} is {order.status}")
        order.status = OrderStatus.PAID
        self.events.publish("order.paid", order_id=order_id)
        return order

    def cancel_order(self, order_id):
        order = self.repo.get(order_id)
        if order.status not in (OrderStatus.NEW, OrderStatus.PAID):
            raise InvalidTransition(f"order {order_id} is {order.status}")
        self.inventory.release_all(self._items(order))
        order.status = OrderStatus.CANCELLED
        self.events.publish("order.cancelled", order_id=order_id)
        return order

    def ship_order(self, order_id):
        order = self.repo.get(order_id)
        if order.status != OrderStatus.PAID:
            raise InvalidTransition(f"order {order_id} is {order.status}")
        plan = plan_shipment(order, self.catalog)
        self.inventory.commit_all(self._items(order))
        order.status = OrderStatus.SHIPPED
        self.events.publish("order.shipped", order_id=order_id, carrier=plan.carrier)
        return plan
