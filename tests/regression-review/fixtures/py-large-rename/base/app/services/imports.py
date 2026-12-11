from app.logging_utils import log_event


def handle_imports(payload):
    log_event("imports.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("imports.done", id=payload["id"])
    return result
