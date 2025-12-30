from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from ..config import ALLOW_ORIGINS, ALLOW_METHODS, ALLOW_HEADERS
from .routes import api_router

app = FastAPI(title="Job Fit Scoring API")
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOW_ORIGINS,
    allow_methods=ALLOW_METHODS,
    allow_headers=ALLOW_HEADERS,
)
