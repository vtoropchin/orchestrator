from app.logging_utils import log_event


def handle_returns(payload):
    log_event("returns.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("returns.done", id=payload["id"])
    return result
