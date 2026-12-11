from billing.pricing import apply_discount, with_tax


def checkout_total(items, coupon, tax_rate):
    subtotal = sum(item["price"] * item["qty"] for item in items)
    discounted = apply_discount(subtotal, coupon.get("percent", 0) / 100)
    return with_tax(discounted, tax_rate)
