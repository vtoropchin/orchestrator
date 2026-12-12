from app.telemetry import emit


def handle_invoices(payload):
    emit("invoices.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("invoices.done", id=payload["id"])
    return result
