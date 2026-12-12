from app.logging_utils import log_event


def handle_reviews(payload):
    log_event("reviews.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("reviews.done", id=payload["id"])
    return result
