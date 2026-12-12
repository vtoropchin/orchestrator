def label(status, labels):
    if status not in labels:
        return "unknown"
    return labels[status]
