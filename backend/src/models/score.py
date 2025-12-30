from pydantic import BaseModel
from typing import List, Optional, Dict

class ItemScore(BaseModel):
    itemId: str
    score: float
    evidenceRef: Optional[str] = None
    confidence: Optional[str] = None
    hit: bool = False

class MissingItem(BaseModel):
    itemId: str
    required: bool = False

class DimensionScores(BaseModel):
    hardSkills: float = 0.0
    softSkills: float = 0.0
    fit: float = 0.0

class ScoreBreakdown(BaseModel):
    totalScore: float
    dimensionScores: DimensionScores
    itemScores: List[ItemScore]
    missingItems: List[MissingItem]
    generatedAt: str
    templateVersion: Optional[str] = None
    explanationRefs: List[ItemScore] = []
    independentScores: Dict[str, float] = {}
    independentTotal: float = 0.0
