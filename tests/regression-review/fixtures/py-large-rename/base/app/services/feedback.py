from app.logging_utils import log_event


def handle_feedback(payload):
    log_event("feedback.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("feedback.done", id=payload["id"])
    return result
