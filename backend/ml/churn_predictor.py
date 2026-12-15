import numpy as np
import pandas as pd
from typing import Dict, Any, List

class ChurnPredictor:
    def predict_customer_churn(self, customer_data: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Calculates customer churn probability based on Recency, Frequency, Support tickets, and CLV.
        """
        results = []
        for cust in customer_data:
            recency_days = cust.get("days_since_last_order", 30)
            order_count = cust.get("total_orders", 5)
            clv = cust.get("clv_score", 3000.0)
            
            # Logistic churn calculation
            score = (recency_days / 180.0) * 0.5 + (1.0 / (order_count + 1)) * 0.3 - (clv / 20000.0) * 0.2
            prob = max(0.02, min(0.98, float(1 / (1 + np.exp(-score * 3)))))
            
            segment = "Regular"
            if prob > 0.65:
                segment = "At-Risk"
            elif clv > 8000 and prob < 0.25:
                segment = "VIP"
            elif order_count <= 2:
                segment = "New"

            results.append({
                "customer_id": cust.get("id"),
                "name": cust.get("name"),
                "segment": segment,
                "churn_probability": round(prob, 2),
                "risk_level": "High" if prob > 0.6 else ("Medium" if prob > 0.3 else "Low"),
                "recommended_retention_action": "Send VIP Discount & Account Manager Call" if prob > 0.6 else "Include in Quarterly Newsletter"
            })
            
        return results

churn_predictor = ChurnPredictor()
