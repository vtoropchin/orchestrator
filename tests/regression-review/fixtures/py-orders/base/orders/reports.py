from collections import Counter

from .models import OrderStatus


def _counted(orders):
    return [o for o in orders if o.status != OrderStatus.CANCELLED]


def units_by_sku(orders):
    units = Counter()
    for order in _counted(orders):
        for line in order.lines:
            units[line.sku] += line.qty
    return dict(units)


def revenue_cents(orders):
    return sum(order.subtotal_cents for order in _counted(orders))
