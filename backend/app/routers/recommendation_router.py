from fastapi import APIRouter
from backend.ml.recommendation_engine import recommendation_engine

router = APIRouter(prefix="/recommendations", tags=["AI Recommendation Engine"])

@router.get("/")
def get_recommendations():
    return recommendation_engine.generate_recommendations({})
