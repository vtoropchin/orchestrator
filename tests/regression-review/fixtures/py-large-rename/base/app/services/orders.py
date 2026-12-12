from app.logging_utils import log_event


def handle_orders(payload):
    log_event("orders.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("orders.done", id=payload["id"])
    return result
