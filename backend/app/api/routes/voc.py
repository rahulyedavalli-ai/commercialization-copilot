from fastapi import APIRouter

from app.schemas.voc import VocAnalysis, VocAnalysisRequest
from app.services.voc_service import analyze_voc

router = APIRouter()


@router.post("/analyze", response_model=VocAnalysis)
async def analyze(request: VocAnalysisRequest) -> VocAnalysis:
    return analyze_voc(request.evidence_units)
