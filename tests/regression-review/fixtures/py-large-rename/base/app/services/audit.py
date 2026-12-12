from app.logging_utils import log_event


def handle_audit(payload):
    log_event("audit.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("audit.done", id=payload["id"])
    return result
