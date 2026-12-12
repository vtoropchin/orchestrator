from dataclasses import dataclass

from .carriers import select_carrier


@dataclass(frozen=True)
class ShipmentPlan:
    order_id: int
    carrier: str
    weight: float
    items: tuple


def plan_shipment(order, catalog):
    items = tuple((line.sku, line.qty) for line in order.lines)
    weight = sum(catalog.weight_of(sku) * qty for sku, qty in items)
    carrier = select_carrier(weight)
    return ShipmentPlan(order.id, carrier.code, round(weight, 3), items)
