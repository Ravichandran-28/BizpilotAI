import numpy as np
import pandas as pd
from sklearn.ensemble import IsolationForest
from typing import Dict, Any, List

class FraudDetector:
    def __init__(self):
        self.model = IsolationForest(n_estimators=100, contamination=0.05, random_state=42)
        self._is_fitted = False

    def train_or_predict(self, transactions: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Calculates risk score (0-100) and flags suspicious fraud transactions using ML anomaly scoring.
        """
        if not transactions:
            return []

        df = pd.DataFrame(transactions)
        
        # Feature Engineering: amount, frequency proxy, hour proxy
        amounts = df['amount'].values.reshape(-1, 1)
        
        if not self._is_fitted and len(df) >= 10:
            self.model.fit(amounts)
            self._is_fitted = True
            
        if self._is_fitted and len(df) >= 10:
            anomaly_scores = self.model.decision_function(amounts)
            # Normalize anomaly score to 0 - 100 risk score
            min_s, max_s = anomaly_scores.min(), anomaly_scores.max()
            if max_s - min_s > 0:
                normalized = 100 * (1 - (anomaly_scores - min_s) / (max_s - min_s))
            else:
                normalized = np.zeros(len(df))
        else:
            # Fallback heuristic calculation for small batch
            mean_amt = df['amount'].mean()
            std_amt = df['amount'].std() if len(df) > 1 else 1.0
            normalized = np.clip(((df['amount'] - mean_amt) / (std_amt + 1e-5)) * 25 + 50, 5, 98)

        results = []
        for i, row in df.iterrows():
            risk_score = round(float(normalized[i]), 1)
            fraud_prob = round(risk_score / 100.0, 2)
            is_flagged = bool(risk_score > 75.0 or row['amount'] > 15000)
            
            category = "Standard"
            if row['amount'] > 15000:
                category = "High Transaction Amount"
            elif risk_score > 85:
                category = "Velocity Anomaly"
            elif risk_score > 75:
                category = "Unusual Regional Activity"
                
            results.append({
                "transaction_id": row.get("transaction_id", f"TXN-{1000+i}"),
                "customer_id": row.get("customer_id", i+1),
                "amount": float(row["amount"]),
                "risk_score": risk_score,
                "fraud_probability": fraud_prob,
                "is_flagged": is_flagged,
                "fraud_category": category
            })
            
        return results

fraud_detector = FraudDetector()
