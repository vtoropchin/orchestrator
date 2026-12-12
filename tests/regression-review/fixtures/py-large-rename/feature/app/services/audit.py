from app.telemetry import emit


def handle_audit(payload):
    emit("audit.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("audit.done", id=payload["id"])
    return result
