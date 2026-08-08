from fastapi import APIRouter

from app.schemas.sources import NormalizeSourcesRequest, NormalizeSourcesResponse
from app.services.evidence_service import normalize_sources

router = APIRouter()


@router.post("/normalize", response_model=NormalizeSourcesResponse)
async def normalize(request: NormalizeSourcesRequest) -> NormalizeSourcesResponse:
    return NormalizeSourcesResponse(
        sources=request.sources,
        evidence_units=normalize_sources(request.sources),
    )
