from app.logging_utils import log_event


def handle_inventory(payload):
    log_event("inventory.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("inventory.done", id=payload["id"])
    return result
