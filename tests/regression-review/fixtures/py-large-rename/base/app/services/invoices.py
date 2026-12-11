from app.logging_utils import log_event


def handle_invoices(payload):
    log_event("invoices.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("invoices.done", id=payload["id"])
    return result
