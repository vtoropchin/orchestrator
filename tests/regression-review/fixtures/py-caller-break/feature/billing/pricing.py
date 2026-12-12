"""Price calculations shared by checkout and invoicing."""


def apply_discount(price, rate):
    """Return price reduced by `rate`, a fraction between 0 and 1."""
    if rate <= 0:
        return price
    return round(price * (1 - rate), 2)


def with_tax(price, tax_rate):
    return round(price * (1 + tax_rate), 2)
