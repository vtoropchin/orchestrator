from .errors import ShippingUnavailable

# (max parcel weight in kg, inclusive; price in cents)
TARIFFS = [
    (1.0, 300),
    (5.0, 550),
    (10.0, 900),
    (30.0, 1900),
]


def parcel_weight(catalog, lines):
    return sum(catalog.weight_of(line.sku) * line.qty for line in lines)


def quote(catalog, lines):
    """Shipping price for a single parcel with the given lines."""
    if not lines:
        return 0
    weight = parcel_weight(catalog, lines)
    for max_kg, price in TARIFFS:
        if weight <= max_kg:
            return price
    raise ShippingUnavailable(f"parcel too heavy: {weight:.2f} kg")
