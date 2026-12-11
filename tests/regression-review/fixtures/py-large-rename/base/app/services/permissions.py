from app.logging_utils import log_event


def handle_permissions(payload):
    log_event("permissions.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("permissions.done", id=payload["id"])
    return result
