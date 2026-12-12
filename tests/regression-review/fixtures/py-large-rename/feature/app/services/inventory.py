from app.telemetry import emit


def handle_inventory(payload):
    emit("inventory.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("inventory.done", id=payload["id"])
    return result
