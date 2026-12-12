from app.logging_utils import log_event


def handle_billing_profiles(payload):
    log_event("billing_profiles.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("billing_profiles.done", id=payload["id"])
    return result
