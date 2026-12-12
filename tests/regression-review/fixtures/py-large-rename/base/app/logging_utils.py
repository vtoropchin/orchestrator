import json
import sys


def log_event(name, **fields):
    sys.stdout.write(json.dumps({"event": name, **fields}) + "\n")
