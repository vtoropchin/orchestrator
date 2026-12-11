from app.telemetry import emit


def handle_accounts(payload):
    emit("accounts.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("accounts.done", id=payload["id"])
    return result
