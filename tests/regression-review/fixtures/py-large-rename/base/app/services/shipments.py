from app.logging_utils import log_event


def handle_shipments(payload):
    log_event("shipments.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("shipments.done", id=payload["id"])
    return result
