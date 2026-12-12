from app.telemetry import emit


def handle_search_index(payload):
    emit("search_index.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("search_index.done", id=payload["id"])
    return result
