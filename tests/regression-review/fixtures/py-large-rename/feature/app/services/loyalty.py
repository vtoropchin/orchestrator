from app.telemetry import emit


def handle_loyalty(payload):
    emit("loyalty.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("loyalty.done", id=payload["id"])
    return result
