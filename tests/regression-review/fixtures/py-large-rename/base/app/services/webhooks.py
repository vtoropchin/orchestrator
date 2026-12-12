from app.logging_utils import log_event


def handle_webhooks(payload):
    log_event("webhooks.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("webhooks.done", id=payload["id"])
    return result
