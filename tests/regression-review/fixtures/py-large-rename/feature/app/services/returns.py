from app.telemetry import emit


def handle_returns(payload):
    emit("returns.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("returns.done", id=payload["id"])
    return result
