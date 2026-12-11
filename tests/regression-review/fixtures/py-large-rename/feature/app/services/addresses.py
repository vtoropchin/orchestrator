from app.telemetry import emit


def handle_addresses(payload):
    emit("addresses.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("addresses.done", id=payload["id"])
    return result
