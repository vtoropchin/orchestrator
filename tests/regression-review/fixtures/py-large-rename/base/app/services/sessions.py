from app.logging_utils import log_event


def handle_sessions(payload):
    log_event("sessions.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("sessions.done", id=payload["id"])
    return result
