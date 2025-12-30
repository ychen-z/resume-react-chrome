from fastapi import APIRouter
from pydantic import BaseModel
from ..models.candidate import CandidateProfile
from ..models.job import JobRequirement
from ..models.template import DimensionWeight
from ..models.score import ScoreBreakdown
from ..services.scoring import compute_score

router = APIRouter()

class ScoreRequest(BaseModel):
    candidate: CandidateProfile
    job: JobRequirement
    weights: DimensionWeight | None = None

@router.post("/score", response_model=ScoreBreakdown)
def score(req: ScoreRequest):
    return compute_score(req.candidate, req.job, req.weights)

