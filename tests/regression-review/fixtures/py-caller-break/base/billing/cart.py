def cheapest_item(items):
    if not items:
        return None
    best = items[0]
    for item in items[1:]:
        if item["price"] < best["price"]:
            best = item
    return best


def price_steps(items):
    """Price differences between neighbouring items, in cart order."""
    steps = []
    for i in range(len(items) - 1):
        steps.append(items[i + 1]["price"] - items[i]["price"])
    return steps
