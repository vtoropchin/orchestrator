from app.telemetry import emit


def handle_campaigns(payload):
    emit("campaigns.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("campaigns.done", id=payload["id"])
    return result
