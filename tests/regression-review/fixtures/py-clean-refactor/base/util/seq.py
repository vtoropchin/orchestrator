def chunks(seq, size):
    if size <= 0:
        raise ValueError("size must be positive")
    out = []
    i = 0
    while i < len(seq):
        out.append(seq[i:i + size])
        i += size
    return out


def by_name(users):
    return sorted(users, key=lambda u: u["name"])
