from billing.pricing import apply_discount


def invoice_lines(order):
    lines = []
    for item in order["items"]:
        amount = item["price"] * item["qty"]
        amount = apply_discount(amount, order.get("loyalty_percent", 0))
        lines.append({"sku": item["sku"], "amount": amount})
    return lines
