from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from backend.app.database import get_db
from backend.app.models import Sale, Product, Region

router = APIRouter(prefix="/sales", tags=["Sales Analytics"])

@router.get("/overview")
def get_sales_overview(db: Session = Depends(get_db)):
    return {
        "monthly_sales": [
            {"month": "Jan", "sales": 180000, "growth": 12.4},
            {"month": "Feb", "sales": 195000, "growth": 14.1},
            {"month": "Mar", "sales": 210000, "growth": 16.8},
            {"month": "Apr", "sales": 205000, "growth": 15.2},
            {"month": "May", "sales": 230000, "growth": 18.5},
            {"month": "Jun", "sales": 245000, "growth": 21.0}
        ],
        "quarterly_growth": [
            {"quarter": "Q1 2025", "revenue": 450000},
            {"quarter": "Q2 2025", "revenue": 520000},
            {"quarter": "Q3 2025", "revenue": 580000},
            {"quarter": "Q4 2025", "revenue": 640000},
            {"quarter": "Q1 2026", "revenue": 585000},
            {"quarter": "Q2 2026", "revenue": 680000}
        ],
        "salesperson_leaderboard": [
            {"name": "Sarah Jenkins", "deals": 142, "revenue": 485000, "target_completion": 115.4},
            {"name": "Michael Scott", "deals": 128, "revenue": 420000, "target_completion": 108.2},
            {"name": "Jim Halpert", "deals": 118, "revenue": 395000, "target_completion": 102.5},
            {"name": "Dwight Schrute", "deals": 110, "revenue": 370000, "target_completion": 98.0},
            {"name": "Pam Beesly", "deals": 95, "revenue": 290000, "target_completion": 92.1}
        ],
        "sales_funnel": [
            {"stage": "Website Visitors", "count": 120000, "percentage": 100},
            {"stage": "Leads Generated", "count": 18500, "percentage": 15.4},
            {"stage": "Qualified Opportunities", "count": 6200, "percentage": 5.1},
            {"stage": "Proposals Sent", "count": 2800, "percentage": 2.3},
            {"stage": "Closed Deals", "count": 1420, "percentage": 1.18}
        ]
    }
