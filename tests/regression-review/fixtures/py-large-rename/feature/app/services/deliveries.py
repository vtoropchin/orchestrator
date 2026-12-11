from app.telemetry import emit


def handle_deliveries(payload):
    emit("deliveries.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("deliveries.done", id=payload["id"])
    return result
