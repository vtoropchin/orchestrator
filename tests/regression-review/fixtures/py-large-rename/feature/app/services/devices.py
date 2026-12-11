from app.telemetry import emit


def handle_devices(payload):
    emit("devices.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("devices.done", id=payload["id"])
    return result
