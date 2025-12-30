def confidence_for(ref: str | None):
    if ref and len(ref) > 0:
        return "strong"
    return "unknown"

