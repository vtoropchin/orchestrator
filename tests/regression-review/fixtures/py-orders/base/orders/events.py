from collections import defaultdict


class EventBus:
    def __init__(self):
        self._handlers = defaultdict(list)
        self.history = []

    def subscribe(self, name, handler):
        self._handlers[name].append(handler)

    def publish(self, name, **payload):
        self.history.append((name, payload))
        for handler in list(self._handlers[name]):
            handler(**payload)
