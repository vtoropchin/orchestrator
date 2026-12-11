import json
import os

from .catalog import Catalog
from .events import EventBus
from .inventory import Inventory
from .repository import OrderRepository
from .service import OrderService


def build_service(data_dir):
    catalog = Catalog.from_file(os.path.join(data_dir, "products.json"))
    with open(os.path.join(data_dir, "stock.json"), encoding="utf-8") as fh:
        stock = json.load(fh)
    return OrderService(catalog, Inventory(stock), OrderRepository(), EventBus())
