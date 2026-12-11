import json
import sys


def emit(name, **fields):
    sys.stdout.write(json.dumps({"event": name, **fields}) + "\n")
