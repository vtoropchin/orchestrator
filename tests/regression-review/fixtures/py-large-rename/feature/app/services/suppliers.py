from app.telemetry import emit


def handle_suppliers(payload):
    emit("suppliers.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("suppliers.done", id=payload["id"])
    return result
