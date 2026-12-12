from app.logging_utils import log_event


def run(store):
    removed = store.delete_expired()
    log_event("nightly_cleanup.done", removed=removed)
    return removed
