import json

from .errors import UnknownProduct
from .models import Product


class Catalog:
    def __init__(self, products=()):
        self._products = {p.sku: p for p in products}

    @classmethod
    def from_file(cls, path):
        with open(path, encoding="utf-8") as fh:
            raw = json.load(fh)
        return cls(Product(**item) for item in raw)

    def get(self, sku):
        try:
            return self._products[sku]
        except KeyError:
            raise UnknownProduct(sku) from None

    def price_of(self, sku):
        return self.get(sku).price_cents

    def weight_of(self, sku):
        """Weight of a single unit, grams."""
        return self.get(sku).weight_g

    def active_skus(self):
        return sorted(sku for sku, p in self._products.items() if p.active)
