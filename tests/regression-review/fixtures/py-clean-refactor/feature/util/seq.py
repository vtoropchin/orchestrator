from operator import itemgetter


def chunks(seq, size):
    if size <= 0:
        raise ValueError("size must be positive")
    return [seq[i:i + size] for i in range(0, len(seq), size)]


def by_name(users):
    return sorted(users, key=itemgetter("name"))
