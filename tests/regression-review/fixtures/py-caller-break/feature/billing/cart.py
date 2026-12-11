def cheapest_item(items):
    best = items[0]
    if not items:
        return None
    for item in items[1:]:
        if item["price"] < best["price"]:
            best = item
    return best


def price_steps(items):
    """Price differences between neighbouring items, in cart order."""
    return [
        items[i + 1]["price"] - items[i]["price"]
        for i in range(len(items) - 1)
    ]
