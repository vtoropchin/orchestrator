from app.logging_utils import log_event


def handle_vendor_payouts(payload, rate):
    log_event("vendor_payouts.start", id=payload["id"])
    amount = round(payload["amount"] * rate, 2)
    result = {"id": payload["id"], "amount": amount, "status": "ok"}
    log_event("vendor_payouts.done", id=payload["id"], amount=amount)
    return result
