from .errors import OutOfStock


def _merge(items):
    merged = {}
    for sku, qty in items:
        merged[sku] = merged.get(sku, 0) + qty
    return merged


class Inventory:
    def __init__(self, stock=None):
        self._on_hand = dict(stock or {})
        self._reserved = {}

    def on_hand(self, sku):
        return self._on_hand.get(sku, 0)

    def reserved(self, sku):
        return self._reserved.get(sku, 0)

    def available(self, sku):
        return self.on_hand(sku) - self.reserved(sku)

    def receive(self, sku, qty):
        if qty <= 0:
            raise ValueError("received quantity must be positive")
        self._on_hand[sku] = self.on_hand(sku) + qty

    def reserve_all(self, items):
        wanted = _merge(items)
        short = {sku: qty - self.available(sku)
                 for sku, qty in wanted.items() if self.available(sku) < qty}
        if short:
            raise OutOfStock(short)
        for sku, qty in wanted.items():
            self._reserved[sku] = self.reserved(sku) + qty

    def release_all(self, items):
        for sku, qty in _merge(items).items():
            self._reserved[sku] = max(0, self.reserved(sku) - qty)

    def commit_all(self, items):
        """Turn reservations into actual stock movements (goods left the warehouse)."""
        for sku, qty in _merge(items).items():
            self._reserved[sku] = max(0, self.reserved(sku) - qty)
            self._on_hand[sku] = self.on_hand(sku) - qty
