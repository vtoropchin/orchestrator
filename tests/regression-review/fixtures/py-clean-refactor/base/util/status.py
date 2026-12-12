def label(status, labels):
    if status not in labels:
        return "unknown"
    try:
        return labels[status]
    except KeyError:
        return "unknown"
