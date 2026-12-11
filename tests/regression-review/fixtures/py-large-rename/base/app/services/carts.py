from app.logging_utils import log_event


def handle_carts(payload):
    log_event("carts.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("carts.done", id=payload["id"])
    return result
