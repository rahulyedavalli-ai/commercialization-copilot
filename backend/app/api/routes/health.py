from fastapi import APIRouter, Request

router = APIRouter()


@router.get("/health")
async def health(request: Request) -> dict[str, str | bool]:
    return {
        "status": "ok",
        "service": "commercialization-copilot",
        "demo_mode": request.app.state.settings.demo_mode,
    }
