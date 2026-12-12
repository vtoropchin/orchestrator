from app.telemetry import emit


def handle_billing_profiles(payload):
    emit("billing_profiles.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("billing_profiles.done", id=payload["id"])
    return result
