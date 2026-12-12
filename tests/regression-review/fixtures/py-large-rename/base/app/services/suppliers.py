from app.logging_utils import log_event


def handle_suppliers(payload):
    log_event("suppliers.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("suppliers.done", id=payload["id"])
    return result
