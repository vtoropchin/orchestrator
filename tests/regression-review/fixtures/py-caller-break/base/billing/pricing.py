"""Price calculations shared by checkout and invoicing."""


def apply_discount(price, percent):
    """Return price reduced by `percent` (0..100)."""
    if percent <= 0:
        return price
    return round(price * (1 - percent / 100), 2)


def with_tax(price, tax_rate):
    return round(price * (1 + tax_rate), 2)
