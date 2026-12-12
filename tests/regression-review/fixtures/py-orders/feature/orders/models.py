from dataclasses import dataclass, field
from datetime import datetime, timezone


@dataclass(frozen=True)
class Product:
    sku: str
    name: str
    price_cents: int
    weight_g: int
    active: bool = True


@dataclass(frozen=True)
class OrderLine:
    sku: str
    qty: int
    unit_price_cents: int

    def __post_init__(self):
        if self.qty <= 0:
            raise ValueError(f"quantity must be positive: {self.qty}")

    @property
    def total_cents(self):
        return self.qty * self.unit_price_cents


class OrderStatus:
    NEW = "new"
    PAID = "paid"
    SHIPPED = "shipped"
    CANCELLED = "cancelled"


@dataclass
class Order:
    id: int
    customer_id: str
    lines: list
    status: str = OrderStatus.NEW
    shipping_cents: int = 0
    created_at: datetime = field(default_factory=lambda: datetime.now(timezone.utc))

    def __post_init__(self):
        if not self.lines:
            raise ValueError("order must contain at least one line")

    @property
    def subtotal_cents(self):
        return sum(line.total_cents for line in self.lines)
