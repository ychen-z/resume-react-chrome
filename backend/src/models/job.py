from pydantic import BaseModel
from typing import List, Optional

class JobItem(BaseModel):
    name: str
    required: bool = False
    weight: float = 0.0

class JobRequirement(BaseModel):
    title: Optional[str] = None
    hardSkills: List[JobItem] = []
    softSkills: List[JobItem] = []
    fitCriteria: List[JobItem] = []
    version: Optional[str] = None
    notes: Optional[str] = None

