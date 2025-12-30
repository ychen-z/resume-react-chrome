from fastapi import APIRouter
from fastapi.responses import PlainTextResponse
from pathlib import Path
from .score import router as score_router

api_router = APIRouter()
api_router.include_router(score_router, prefix="")

@api_router.get("/spec/openapi", response_class=PlainTextResponse)
def get_openapi_spec():
    root = Path(__file__).resolve().parents[3]
    spec_path = root / "specs" / "1-job-fit-scoring" / "contracts" / "openapi.yaml"
    try:
        with spec_path.open("r", encoding="utf-8") as f:
            return f.read()
    except Exception:
        return "# openapi.yaml not found"
