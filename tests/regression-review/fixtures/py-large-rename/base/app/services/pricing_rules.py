from app.logging_utils import log_event


def handle_pricing_rules(payload):
    log_event("pricing_rules.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("pricing_rules.done", id=payload["id"])
    return result
