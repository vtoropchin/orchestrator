from app.telemetry import emit


def handle_permissions(payload):
    emit("permissions.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("permissions.done", id=payload["id"])
    return result
