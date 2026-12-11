from app.logging_utils import log_event


def handle_addresses(payload):
    log_event("addresses.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("addresses.done", id=payload["id"])
    return result
