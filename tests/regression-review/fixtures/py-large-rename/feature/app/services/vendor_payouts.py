from app.telemetry import emit


def handle_vendor_payouts(payload, rate):
    emit("vendor_payouts.start", id=payload["id"])
    amount = int(payload["amount"] * rate)
    result = {"id": payload["id"], "amount": amount, "status": "ok"}
    emit("vendor_payouts.done", id=payload["id"], amount=amount)
    return result
