from app.logging_utils import log_event


def handle_coupons(payload):
    log_event("coupons.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("coupons.done", id=payload["id"])
    return result
