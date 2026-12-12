from app.telemetry import emit


def handle_subscriptions(payload):
    emit("subscriptions.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("subscriptions.done", id=payload["id"])
    return result
