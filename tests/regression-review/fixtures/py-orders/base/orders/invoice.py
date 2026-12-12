from .tax import vat_cents


def build_invoice(order, catalog):
    rows = []
    for line in order.lines:
        rows.append({
            "sku": line.sku,
            "name": catalog.get(line.sku).name,
            "qty": line.qty,
            "unit_price_cents": line.unit_price_cents,
            "total_cents": line.total_cents,
        })
    net = order.subtotal_cents
    vat = vat_cents(net)
    return {
        "order_id": order.id,
        "customer_id": order.customer_id,
        "rows": rows,
        "net_cents": net,
        "vat_cents": vat,
        "total_cents": net + vat,
    }
