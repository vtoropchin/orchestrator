from app.telemetry import emit


def handle_orders(payload):
    emit("orders.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("orders.done", id=payload["id"])
    return result
