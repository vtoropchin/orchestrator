from app.telemetry import emit


def handle_shipments(payload):
    emit("shipments.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("shipments.done", id=payload["id"])
    return result
