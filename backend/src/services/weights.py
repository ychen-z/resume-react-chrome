def normalize(a: float, b: float, c: float):
    total = max(a + b + c, 1e-9)
    return a / total, b / total, c / total

