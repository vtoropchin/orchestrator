from app.telemetry import emit


def handle_feedback(payload):
    emit("feedback.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("feedback.done", id=payload["id"])
    return result
