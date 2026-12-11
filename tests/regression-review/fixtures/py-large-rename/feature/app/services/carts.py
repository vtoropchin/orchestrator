from app.telemetry import emit


def handle_carts(payload):
    emit("carts.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("carts.done", id=payload["id"])
    return result
