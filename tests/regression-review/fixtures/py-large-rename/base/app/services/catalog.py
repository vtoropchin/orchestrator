from app.logging_utils import log_event


def handle_catalog(payload):
    log_event("catalog.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("catalog.done", id=payload["id"])
    return result
