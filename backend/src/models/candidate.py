from pydantic import BaseModel
from typing import List, Optional

class CandidateSkill(BaseModel):
    name: str
    level: Optional[str] = None
    evidenceRef: Optional[str] = None

class CandidateProject(BaseModel):
    name: str
    description: Optional[str] = None
    skillsUsed: List[str] = []
    evidenceRef: Optional[str] = None

class Education(BaseModel):
    degree: Optional[str] = None
    school: Optional[str] = None
    year: Optional[int] = None

class Certificate(BaseModel):
    name: str
    issuer: Optional[str] = None
    year: Optional[int] = None
    evidenceRef: Optional[str] = None

class OpenSourceItem(BaseModel):
    repo: Optional[str] = None
    contributionType: Optional[str] = None
    link: Optional[str] = None

class Assessment(BaseModel):
    name: str
    score: Optional[float] = None
    date: Optional[str] = None

class CandidateProfile(BaseModel):
    name: Optional[str] = None
    languages: List[str] = []
    skills: List[CandidateSkill] = []
    projects: List[CandidateProject] = []
    education: List[Education] = []
    certificates: List[Certificate] = []
    openSource: List[OpenSourceItem] = []
    assessments: List[Assessment] = []

