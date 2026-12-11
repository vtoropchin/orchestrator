from app.telemetry import emit


def handle_coupons(payload):
    emit("coupons.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("coupons.done", id=payload["id"])
    return result
