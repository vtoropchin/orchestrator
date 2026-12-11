from dataclasses import dataclass

from .errors import NoCarrierAvailable


@dataclass(frozen=True)
class Carrier:
    code: str
    name: str
    max_weight_kg: float


# Cheapest first.
CARRIERS = (
    Carrier("post", "Post", 2.0),
    Carrier("courier", "Courier", 25.0),
    Carrier("freight", "Freight", 1000.0),
)


def select_carrier(weight_kg):
    for carrier in CARRIERS:
        if weight_kg <= carrier.max_weight_kg:
            return carrier
    raise NoCarrierAvailable(f"no carrier takes {weight_kg} kg")
