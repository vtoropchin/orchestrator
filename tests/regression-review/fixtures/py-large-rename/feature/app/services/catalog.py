from app.telemetry import emit


def handle_catalog(payload):
    emit("catalog.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("catalog.done", id=payload["id"])
    return result
