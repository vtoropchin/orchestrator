from app.telemetry import emit


def handle_notifications(payload):
    emit("notifications.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("notifications.done", id=payload["id"])
    return result
