import React, { useEffect, useState } from "react";
import WeightControl from "../../components/WeightControl";
import Breakdown from "../../components/Breakdown";
import { score } from "../../services/api";
import { getWeights, setResult } from "../../services/store";

export default function ScorePage() {
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const r = params.get("result");
    if (r) {
      let text = "";
      try {
        text = decodeURIComponent(escape(atob(r)));
      } catch (e) {
        try {
          text = atob(r);
        } catch {
          text = "";
        }
      }
      try {
        const obj = JSON.parse(text);
        setResult(obj);
      } catch {}
    }
  }, []);
  async function run() {
    setLoading(true);
    const w = getWeights();
    const res = await score(
      { name: "候选人", skills: [{ name: "JavaScript" }, { name: "React" }] },
      {
        title: "前端工程师",
        hardSkills: [{ name: "React", required: true, weight: 1 }],
        softSkills: [{ name: "沟通", required: false, weight: 0.5 }],
        fitCriteria: [{ name: "行业经验", required: false, weight: 0.5 }],
      },
      { hardSkillsWeight: w.hard, softSkillsWeight: w.soft, fitWeight: w.fit }
    );
    setResult(res);
    setLoading(false);
  }
  return (
    <div>
      <h2>人岗匹配评分</h2>
      <WeightControl />
      <button disabled={loading} onClick={run}>
        生成评分
      </button>
      <Breakdown />
    </div>
  );
}
