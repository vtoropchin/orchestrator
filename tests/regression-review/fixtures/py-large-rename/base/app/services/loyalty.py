from app.logging_utils import log_event


def handle_loyalty(payload):
    log_event("loyalty.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("loyalty.done", id=payload["id"])
    return result
