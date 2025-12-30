def ensure_float(value, default=0.0):
    try:
        return float(value)
    except Exception:
        return default

def safe_len(seq):
    try:
        return len(seq or [])
    except Exception:
        return 0

