from enum import StrEnum

from pydantic import BaseModel, Field

from app.schemas.common import AnalysisMetadata, ConfidenceLevel
from app.schemas.evidence import EvidenceUnit
from app.schemas.sources import SourceDocument


class InsightCategory(StrEnum):
    PAIN_POINT = "pain_point"
    UNMET_NEED = "unmet_need"
    JOB_TO_BE_DONE = "job_to_be_done"
    BUYING_TRIGGER = "buying_trigger"
    OBJECTION = "objection"
    RECURRING_THEME = "recurring_theme"


class VocInsight(BaseModel):
    insight_id: str
    category: InsightCategory
    title: str
    description: str
    evidence_ids: list[str] = Field(min_length=1)
    confidence: ConfidenceLevel


class VocAnalysisRequest(BaseModel):
    sources: list[SourceDocument] = Field(min_length=1)
    evidence_units: list[EvidenceUnit] = Field(min_length=1)


class VocAnalysis(BaseModel):
    insights: list[VocInsight]
    metadata: AnalysisMetadata
