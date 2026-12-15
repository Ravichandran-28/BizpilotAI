from fastapi import APIRouter
from backend.ml.forecaster import forecaster

router = APIRouter(prefix="/predictive", tags=["Predictive Analytics"])

@router.get("/forecast/sales")
def get_sales_forecast():
    historical = [140000, 155000, 162000, 178000, 185000, 198000, 210000, 225000, 215000, 235000, 245000, 260000]
    return forecaster.forecast_metric(historical, periods_ahead=6)

@router.get("/forecast/revenue")
def get_revenue_forecast():
    historical = [420000, 450000, 480000, 510000, 495000, 540000, 580000, 610000, 630000, 680000, 710000, 750000]
    return forecaster.forecast_metric(historical, periods_ahead=6)

@router.get("/models-summary")
def get_models_summary():
    return {
        "active_models": [
            {"model_name": "Prophet Sales Forecaster v2.4", "accuracy_mape": "3.1%", "status": "Deployed", "last_trained": "2026-07-20"},
            {"model_name": "Isolation Forest Anomaly Detector v1.8", "accuracy_precision": "94.2%", "status": "Deployed", "last_trained": "2026-07-24"},
            {"model_name": "RFM Customer Churn Classifier v3.0", "auc_roc": "0.91", "status": "Deployed", "last_trained": "2026-07-22"},
            {"model_name": "ROI Impact Optimization Engine v1.2", "confidence": "92.0%", "status": "Deployed", "last_trained": "2026-07-25"}
        ]
    }
