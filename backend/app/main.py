import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from backend.app.config import settings
from backend.app.database import engine, Base
from backend.app.routers import (
    auth_router, dashboard_router, sales_router, customer_router,
    finance_router, inventory_router, fraud_router, predictive_router,
    agent_router, recommendation_router, report_router, nl_query_router,
    dataset_router
)

# Initialize Database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Executive Decision Intelligence Platform - AI-powered Business Intelligence & Predictive Analytics API",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Policy
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API Routers
api_prefix = settings.API_V1_STR
app.include_router(auth_router.router, prefix=api_prefix)
app.include_router(dashboard_router.router, prefix=api_prefix)
app.include_router(sales_router.router, prefix=api_prefix)
app.include_router(customer_router.router, prefix=api_prefix)
app.include_router(finance_router.router, prefix=api_prefix)
app.include_router(inventory_router.router, prefix=api_prefix)
app.include_router(fraud_router.router, prefix=api_prefix)
app.include_router(predictive_router.router, prefix=api_prefix)
app.include_router(agent_router.router, prefix=api_prefix)
app.include_router(recommendation_router.router, prefix=api_prefix)
app.include_router(report_router.router, prefix=api_prefix)
app.include_router(nl_query_router.router, prefix=api_prefix)
app.include_router(dataset_router.router, prefix=api_prefix)

# Mount Static Files (for embedded pre-rendered frontend SPA)
static_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "static")
if not os.path.exists(static_dir):
    os.makedirs(static_dir, exist_ok=True)
app.mount("/static", StaticFiles(directory=static_dir), name="static")

@app.get("/health")
def health_check():
    return {"status": "healthy", "platform": "Business Agent AI Dashboard", "version": settings.VERSION}
