from app.logging_utils import log_event


def handle_tickets(payload):
    log_event("tickets.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("tickets.done", id=payload["id"])
    return result
