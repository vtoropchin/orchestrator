from app.telemetry import emit


def handle_sessions(payload):
    emit("sessions.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("sessions.done", id=payload["id"])
    return result
