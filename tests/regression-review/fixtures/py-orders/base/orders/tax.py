VAT_RATE_BP = 2000  # basis points, 20%


def vat_cents(amount_cents, rate_bp=VAT_RATE_BP):
    """VAT on a net amount, rounded half up to a whole cent."""
    if amount_cents < 0:
        raise ValueError("amount must not be negative")
    return (amount_cents * rate_bp + 5000) // 10000
