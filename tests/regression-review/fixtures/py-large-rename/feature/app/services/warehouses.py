from app.telemetry import emit


def handle_warehouses(payload):
    emit("warehouses.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("warehouses.done", id=payload["id"])
    return result
