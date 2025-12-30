import { API_BASE } from "./config";

export type CandidateProfile = {
  name?: string;
  languages?: string[];
  skills?: { name: string; level?: string; evidenceRef?: string }[];
};

export type JobItem = { name: string; required?: boolean; weight?: number };

export type JobRequirement = {
  title?: string;
  hardSkills?: JobItem[];
  softSkills?: JobItem[];
  fitCriteria?: JobItem[];
  version?: string;
};

export type DimensionWeight = {
  hardSkillsWeight?: number;
  softSkillsWeight?: number;
  fitWeight?: number;
  templateVersion?: string;
};

export async function score(candidate: CandidateProfile, job: JobRequirement, weights?: DimensionWeight) {
  const res = await fetch(`${API_BASE}/score`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ candidate, job, weights }),
  });
  return res.json();
}

