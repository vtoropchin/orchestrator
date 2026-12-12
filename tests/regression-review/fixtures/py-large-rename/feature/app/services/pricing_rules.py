from app.telemetry import emit


def handle_pricing_rules(payload):
    emit("pricing_rules.start", id=payload["id"])
    result = {"id": payload["id"], "status": "ok"}
    emit("pricing_rules.done", id=payload["id"])
    return result
