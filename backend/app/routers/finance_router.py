from fastapi import APIRouter

router = APIRouter(prefix="/finance", tags=["Finance Dashboard"])

@router.get("/metrics")
def get_finance_metrics():
    return {
        "gross_revenue": 2458900.0,
        "operating_expenses": 1106505.0,
        "net_profit": 560400.0,
        "gross_margin_percentage": 58.4,
        "net_margin_percentage": 22.8,
        "operating_cash_flow": 680200.0,
        "return_on_investment": 31.4,
        "financial_health_score": 91,
        "cash_flow_statement": [
            {"month": "Jan 2026", "inflow": 220000, "outflow": 160000, "net_cash": 60000},
            {"month": "Feb 2026", "inflow": 235000, "outflow": 168000, "net_cash": 67000},
            {"month": "Mar 2026", "inflow": 250000, "outflow": 175000, "net_cash": 75000},
            {"month": "Apr 2026", "inflow": 245000, "outflow": 172000, "net_cash": 73000},
            {"month": "May 2026", "inflow": 270000, "outflow": 182000, "net_cash": 88000},
            {"month": "Jun 2026", "inflow": 290000, "outflow": 192000, "net_cash": 98000}
        ],
        "budget_vs_actual": [
            {"category": "Sales & Marketing", "budget": 450000, "actual": 425000, "variance": -25000},
            {"category": "Research & Development", "budget": 350000, "actual": 365000, "variance": 15000},
            {"category": "Operations & Logistics", "budget": 280000, "actual": 270000, "variance": -10000},
            {"category": "Admin & Legal", "budget": 120000, "actual": 115000, "variance": -5000}
        ]
    }
