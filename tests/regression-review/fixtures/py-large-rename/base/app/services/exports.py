from app.logging_utils import log_event


def handle_exports(payload):
    log_event("exports.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("exports.done", id=payload["id"])
    return result
