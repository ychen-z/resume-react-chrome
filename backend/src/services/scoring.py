from datetime import datetime
from typing import List
from ..models.candidate import CandidateProfile
from ..models.job import JobRequirement, JobItem
from ..models.score import ScoreBreakdown, DimensionScores, ItemScore, MissingItem
from ..models.template import DimensionWeight
from .weights import normalize
from .evidence import confidence_for

def _match_skill(names: List[str], job_item: JobItem):
    return any(n.lower() == job_item.name.lower() for n in names)

def compute_score(candidate: CandidateProfile, job: JobRequirement, weights: DimensionWeight | None) -> ScoreBreakdown:
    hard_w = weights.hardSkillsWeight if weights else 1.0
    soft_w = weights.softSkillsWeight if weights else 1.0
    fit_w = weights.fitWeight if weights else 1.0
    hard_w, soft_w, fit_w = normalize(hard_w, soft_w, fit_w)

    candidate_skill_names = [s.name for s in candidate.skills]
    hard_scores = []
    soft_scores = []
    fit_scores = []
    missing = []

    def score_items(items: List[JobItem], names: List[str]):
        scores = []
        for it in items:
            hit = _match_skill(names, it)
            base = it.weight if hit else 0.0
            conf = confidence_for(next((s.evidenceRef for s in candidate.skills if s.name.lower() == it.name.lower()), None))
            scores.append(ItemScore(itemId=it.name, score=base, evidenceRef=None, confidence=conf, hit=hit))
            if it.required and not hit:
                missing.append(MissingItem(itemId=it.name, required=True))
        return scores

    hard_scores = score_items(job.hardSkills, candidate_skill_names)
    soft_scores = score_items(job.softSkills, candidate_skill_names)
    fit_scores = score_items(job.fitCriteria, candidate_skill_names)

    hard_total = sum(s.score for s in hard_scores)
    soft_total = sum(s.score for s in soft_scores)
    fit_total = sum(s.score for s in fit_scores)

    dimension_scores = DimensionScores(
        hardSkills=hard_total,
        softSkills=soft_total,
        fit=fit_total,
    )

    total = hard_total * hard_w + soft_total * soft_w + fit_total * fit_w

    all_item_scores = hard_scores + soft_scores + fit_scores
    generated_at = datetime.utcnow().isoformat()

    indep = {}
    indep["experience"] = min(len(candidate.projects) * 0.2, 2.0)
    indep["education"] = 1.0 if any(e.degree for e in candidate.education) else 0.0
    indep["certifications"] = min(len(candidate.certificates) * 0.1, 1.5)
    indep["openSource"] = min(len(candidate.openSource) * 0.15, 1.5)
    indep["languages"] = min(len(candidate.languages) * 0.1, 1.0)
    independent_total = sum(indep.values())

    return ScoreBreakdown(
        totalScore=total,
        dimensionScores=dimension_scores,
        itemScores=all_item_scores,
        missingItems=missing,
        generatedAt=generated_at,
        templateVersion=weights.templateVersion if weights else None,
        explanationRefs=[],
        independentScores=indep,
        independentTotal=independent_total,
    )
