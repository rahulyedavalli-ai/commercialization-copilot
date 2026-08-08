from fastapi import APIRouter

from app.schemas.executive_recommendation import (
    ExecutiveRecommendation,
    ExecutiveRecommendationRequest,
)
from app.services.executive_recommendation_service import (
    generate_executive_recommendation,
)

router = APIRouter()


@router.post("/generate", response_model=ExecutiveRecommendation)
async def generate(
    request: ExecutiveRecommendationRequest,
) -> ExecutiveRecommendation:
    return generate_executive_recommendation(request.voc, request.evidence_units)
