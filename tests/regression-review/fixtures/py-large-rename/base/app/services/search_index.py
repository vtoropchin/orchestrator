from app.logging_utils import log_event


def handle_search_index(payload):
    log_event("search_index.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    log_event("search_index.done", id=payload["id"])
    return result
