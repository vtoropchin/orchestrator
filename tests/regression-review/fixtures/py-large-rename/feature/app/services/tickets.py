from app.telemetry import emit


def handle_tickets(payload):
    emit("tickets.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("tickets.done", id=payload["id"])
    return result
