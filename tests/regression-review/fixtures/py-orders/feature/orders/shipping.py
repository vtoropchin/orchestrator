from bisect import bisect_left

from .errors import ShippingUnavailable

# Upper weight bound of each tariff in grams (inclusive) and its price in cents.
WEIGHT_LIMITS_G = (1000, 5000, 10000, 30000)
PRICES_CENTS = (300, 550, 900, 1900)


def parcel_weight(catalog, lines):
    """Total parcel weight in grams."""
    return sum(catalog.weight_of(line.sku) * line.qty for line in lines)


def quote(catalog, lines):
    """Shipping price for a single parcel with the given lines."""
    if not lines:
        return 0
    weight = parcel_weight(catalog, lines)
    idx = bisect_left(WEIGHT_LIMITS_G, weight)
    if idx == len(WEIGHT_LIMITS_G):
        raise ShippingUnavailable(f"parcel too heavy: {weight} g")
    return PRICES_CENTS[idx]
