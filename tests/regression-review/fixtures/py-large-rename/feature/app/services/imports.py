from app.telemetry import emit


def handle_imports(payload):
    emit("imports.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("imports.done", id=payload["id"])
    return result
