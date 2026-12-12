from app.logging_utils import log_event


def handle_campaigns(payload):
    log_event("campaigns.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("campaigns.done", id=payload["id"])
    return result
