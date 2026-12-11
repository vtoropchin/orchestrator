from app.logging_utils import log_event


def handle_notifications(payload):
    log_event("notifications.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("notifications.done", id=payload["id"])
    return result
