from fastapi import APIRouter

from app.api.routes import executive_recommendation, health, sources, voc

api_router = APIRouter(prefix="/api/v1")
api_router.include_router(health.router, tags=["Health"])
api_router.include_router(sources.router, prefix="/sources", tags=["Sources"])
api_router.include_router(voc.router, prefix="/voc", tags=["VOC Insights"])
api_router.include_router(
    executive_recommendation.router,
    prefix="/executive-recommendation",
    tags=["Executive Recommendation"],
)
