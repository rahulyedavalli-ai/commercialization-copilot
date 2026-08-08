from pydantic import BaseModel, Field

from app.schemas.common import AnalysisMetadata
from app.schemas.evidence import EvidenceUnit
from app.schemas.sources import SourceDocument
from app.schemas.voc import VocAnalysis


class ExecutiveRecommendationRequest(BaseModel):
    sources: list[SourceDocument] = Field(min_length=1)
    evidence_units: list[EvidenceUnit] = Field(min_length=1)
    voc: VocAnalysis


class ExecutiveRecommendation(BaseModel):
    headline: str
    recommendation: str
    recommended_investment: str
    business_opportunity: str
    strategic_risks: list[str]
    success_metrics: list[str]
    next_actions: list[str]
    evidence_ids: list[str] = Field(min_length=1)
    metadata: AnalysisMetadata
