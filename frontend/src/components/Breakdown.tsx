import React from "react";
import { getResult } from "../services/store";

export default function Breakdown() {
  const r = getResult();
  if (!r) return <div>暂无评分结果</div>;
  return (
    <div>
      <div>总分：{r.totalScore}</div>
      <div>硬实力：{r.dimensionScores?.hardSkills}</div>
      <div>软实力：{r.dimensionScores?.softSkills}</div>
      <div>适配性：{r.dimensionScores?.fit}</div>
      <div>独立总分：{r.independentTotal}</div>
      <div>
        独立维度：
        {r.independentScores
          ? Object.keys(r.independentScores).map((k: any) => (
              <span key={k}>
                {k}:{(r.independentScores as any)[k]}{" "}
              </span>
            ))
          : null}
      </div>
      <div>
        缺失项：
        {(r.missingItems || []).map((m: any) => (
          <span key={m.itemId}>{m.itemId}</span>
        ))}
      </div>
    </div>
  );
}
