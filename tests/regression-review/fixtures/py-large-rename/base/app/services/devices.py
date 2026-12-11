from app.logging_utils import log_event


def handle_devices(payload):
    log_event("devices.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("devices.done", id=payload["id"])
    return result
