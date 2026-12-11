from app.logging_utils import log_event


def handle_partners(payload):
    log_event("partners.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("partners.done", id=payload["id"])
    return result
