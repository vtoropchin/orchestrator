from app.logging_utils import log_event


def handle_accounts(payload):
    log_event("accounts.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("accounts.done", id=payload["id"])
    return result
