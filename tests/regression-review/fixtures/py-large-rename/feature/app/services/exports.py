from app.telemetry import emit


def handle_exports(payload):
    emit("exports.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("exports.done", id=payload["id"])
    return result
