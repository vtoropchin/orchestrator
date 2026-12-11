from app.telemetry import emit


def handle_reviews(payload):
    emit("reviews.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("reviews.done", id=payload["id"])
    return result
