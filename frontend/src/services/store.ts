type ScoreState = {
  weights: { hard: number; soft: number; fit: number };
  result: any | null;
};

const state: ScoreState = {
  weights: { hard: 1, soft: 1, fit: 1 },
  result: null,
};

const listeners: Array<() => void> = [];

export function getWeights() {
  return state.weights;
}

function normalizeWeights(h: number, s: number, f: number) {
  const total = Math.max(h + s + f, 1e-9);
  return { hard: h / total, soft: s / total, fit: f / total };
}

export function setWeights(hard: number, soft: number, fit: number) {
  state.weights = normalizeWeights(hard, soft, fit);
  listeners.forEach((l) => l());
}

export function setResult(r: any) {
  state.result = r;
  listeners.forEach((l) => l());
}

export function getResult() {
  return state.result;
}

export function subscribe(fn: () => void) {
  listeners.push(fn);
  return () => {
    const i = listeners.indexOf(fn);
    if (i >= 0) listeners.splice(i, 1);
  };
}
