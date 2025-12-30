import React, { useState } from "react";
import { score } from "../../services/api";
import { getWeights, setResult } from "../../services/store";

export default function InputPage() {
  const [candidateText, setCandidateText] = useState("");
  const [jobText, setJobText] = useState("");
  async function run() {
    const w = getWeights();
    const res = await score(
      { name: "候选人", skills: [{ name: candidateText || "React" }] },
      {
        title: "岗位",
        hardSkills: [{ name: jobText || "React", required: true, weight: 1 }],
      },
      { hardSkillsWeight: w.hard, softSkillsWeight: w.soft, fitWeight: w.fit }
    );
    setResult(res);
  }
  return (
    <div>
      <div>
        <input
          value={candidateText}
          onChange={(e: any) => setCandidateText(e.target.value)}
          placeholder="候选人技能"
        />
      </div>
      <div>
        <input
          value={jobText}
          onChange={(e: any) => setJobText(e.target.value)}
          placeholder="岗位硬技能"
        />
      </div>
      <button onClick={run}>评分</button>
    </div>
  );
}
