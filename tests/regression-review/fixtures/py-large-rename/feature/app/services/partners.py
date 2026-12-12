from app.telemetry import emit


def handle_partners(payload):
    emit("partners.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("partners.done", id=payload["id"])
    return result
