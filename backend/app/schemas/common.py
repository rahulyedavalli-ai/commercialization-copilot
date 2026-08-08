from enum import StrEnum

from pydantic import BaseModel, Field


class ConfidenceLevel(StrEnum):
    HIGH = "high"
    MEDIUM = "medium"
    LOW = "low"


class AnalysisMetadata(BaseModel):
    evidence_coverage: float = Field(ge=0, le=1)
    source_count: int = Field(ge=0)
    confidence: ConfidenceLevel
    missing_information: list[str] = Field(default_factory=list)
    assumptions: list[str] = Field(default_factory=list)
