from pydantic import BaseModel
from typing import List, Optional

class ItemOverride(BaseModel):
    itemId: str
    weight: float

class Governance(BaseModel):
    owner: Optional[str] = None
    scope: Optional[str] = None
    createdAt: Optional[str] = None

class DimensionWeight(BaseModel):
    hardSkillsWeight: float = 0.0
    softSkillsWeight: float = 0.0
    fitWeight: float = 0.0
    itemOverrides: List[ItemOverride] = []
    templateVersion: Optional[str] = None
    governance: Optional[Governance] = None

