import React, { useState, useEffect } from "react";
import { getWeights, setWeights, subscribe } from "../services/store";

export default function WeightControl() {
  const w = getWeights();
  const [hard, setHard] = useState(w.hard);
  const [soft, setSoft] = useState(w.soft);
  const [fit, setFit] = useState(w.fit);
  useEffect(() => {
    setWeights(hard, soft, fit);
  }, [hard, soft, fit]);
  useEffect(() => {
    const unsub = subscribe(() => {
      const nw = getWeights();
      setHard(nw.hard);
      setSoft(nw.soft);
      setFit(nw.fit);
    });
    return () => unsub && unsub();
  }, []);
  return (
    <div>
      <div>
        <label>硬实力</label>
        <input
          type="number"
          value={hard}
          onChange={(e) => setHard(Number(e.target.value) || 0)}
        />
      </div>
      <div>
        <label>软实力</label>
        <input
          type="number"
          value={soft}
          onChange={(e) => setSoft(Number(e.target.value) || 0)}
        />
      </div>
      <div>
        <label>适配性</label>
        <input
          type="number"
          value={fit}
          onChange={(e) => setFit(Number(e.target.value) || 0)}
        />
      </div>
    </div>
  );
}
