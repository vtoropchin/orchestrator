class OrderError(Exception):
    """Base class for domain errors."""


class UnknownProduct(OrderError, LookupError):
    pass


class OutOfStock(OrderError):
    def __init__(self, shortages):
        self.shortages = dict(shortages)
        super().__init__(f"not enough stock: {self.shortages}")


class ShippingUnavailable(OrderError):
    pass


class NoCarrierAvailable(OrderError):
    pass


class InvalidTransition(OrderError):
    pass
