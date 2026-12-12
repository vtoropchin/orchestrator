from app.logging_utils import log_event


def handle_warehouses(payload):
    log_event("warehouses.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("warehouses.done", id=payload["id"])
    return result
