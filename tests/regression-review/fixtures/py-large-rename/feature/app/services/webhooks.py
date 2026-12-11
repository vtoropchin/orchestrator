from app.telemetry import emit


def handle_webhooks(payload):
    emit("webhooks.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("webhooks.done", id=payload["id"])
    return result
