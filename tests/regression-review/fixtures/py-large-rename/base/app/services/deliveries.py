from app.logging_utils import log_event


def handle_deliveries(payload):
    log_event("deliveries.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("deliveries.done", id=payload["id"])
    return result
