from app.logging_utils import log_event


def handle_subscriptions(payload):
    log_event("subscriptions.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("subscriptions.done", id=payload["id"])
    return result
