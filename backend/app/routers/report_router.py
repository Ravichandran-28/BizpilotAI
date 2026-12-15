from fastapi import APIRouter
from fastapi.responses import JSONResponse, Response
from typing import Dict, Any

router = APIRouter(prefix="/reports", tags=["Executive Report Generator"])

@router.get("/generate")
def generate_report(format: str = "pdf"):
    fmt = format.lower().strip()
    
    report_meta = {
        "title": "Executive Decision Intelligence Report - Q3 2026",
        "generated_at": "2026-07-25 14:00:00 UTC",
        "format": fmt.upper(),
        "summary": "Record fiscal growth (+18.4% YoY) driven by APAC expansion and SaaS retention.",
        "kpi_highlights": {
            "Total Revenue": "$2,458,900",
            "Net Profit Margin": "22.8%",
            "Active Customers": "1,000",
            "Financial Health Score": "91/100"
        },
        "key_risks": [
            "Supply chain fulfillment delays in West Region Hardware",
            "Carrying cost on slow-moving legacy SKU lines"
        ],
        "top_recommendations": [
            "Increase APAC marketing budget by 25%",
            "Discontinue Legacy Server Module v2 by Q4"
        ]
    }
    
    if fmt == "excel" or fmt == "xlsx":
        return JSONResponse({
            "message": "Excel Report generated successfully",
            "download_url": "/static/reports/Executive_Report_Q3_2026.xlsx",
            "report_data": report_meta
        })
    elif fmt == "ppt" or fmt == "pptx" or fmt == "powerpoint":
        return JSONResponse({
            "message": "PowerPoint Executive Deck generated successfully",
            "download_url": "/static/reports/Executive_Deck_Q3_2026.pptx",
            "report_data": report_meta
        })
    else:
        return JSONResponse({
            "message": "PDF Executive Report generated successfully",
            "download_url": "/static/reports/Executive_Report_Q3_2026.pdf",
            "report_data": report_meta
        })
