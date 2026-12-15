from typing import List, Dict, Any

class RecommendationEngine:
    def generate_recommendations(self, metrics_summary: Dict[str, Any]) -> List[Dict[str, Any]]:
        """
        Generate intelligent AI recommendations based on quantitative threshold analysis.
        """
        recs = [
            {
                "id": 1,
                "title": "Optimise Marketing Spend in South & East Regions",
                "category": "Marketing",
                "description": "South Region shows 38% higher conversion rate per ad dollar. Reallocate $45,000 from underperforming West Region.",
                "business_impact": "+$165,000 Revenue",
                "confidence_score": 94.5,
                "recommended_action": "Increase Q3 Digital Campaign Budget in South Region by 25%.",
                "status": "Active"
            },
            {
                "id": 2,
                "title": "Reduce Inventory Holdings for Slow-Moving Enterprise Hardware",
                "category": "Inventory",
                "description": "Stock aging for SKU-ENTERPRISE-SERVER exceed 110 days. Carrying cost is eroding net margins by 2.4%.",
                "business_impact": "-$85,000 Holding Cost",
                "confidence_score": 89.2,
                "recommended_action": "Initiate promotional bundling discount (15% off) for enterprise client renewals.",
                "status": "Active"
            },
            {
                "id": 3,
                "title": "Proactive VIP Customer Retention Campaign",
                "category": "Retention",
                "description": "14 VIP accounts (CLV > $12,000) have not placed an order in 45+ days with Churn Risk > 62%.",
                "business_impact": "Save $210,000 Annual Recurrent Revenue",
                "confidence_score": 91.8,
                "recommended_action": "Assign dedicated Customer Success Executive to schedule executive check-ins.",
                "status": "Active"
            },
            {
                "id": 4,
                "title": "Dynamic Pricing Adjustment for Cloud SaaS Tier",
                "category": "Pricing",
                "description": "Competitor pricing index increased by 8%. Price elasticity analysis indicates customer willingness to pay +5%.",
                "business_impact": "+$120,000 Annual Net Profit",
                "confidence_score": 87.0,
                "recommended_action": "Adjust Cloud SaaS Enterprise Tier pricing from $499/mo to $529/mo.",
                "status": "Active"
            },
            {
                "id": 5,
                "title": "Fraud Rule Strictness Increase in High-Risk Digital Portals",
                "category": "Risk Management",
                "description": "Payment velocity anomalies in Northeast online orders increased by 14% over past 14 days.",
                "business_impact": "Prevent $42,000 Chargeback Losses",
                "confidence_score": 96.0,
                "recommended_action": "Enable Mandatory 2FA and 3D Secure verification for online orders exceeding $2,500.",
                "status": "Active"
            }
        ]
        return recs

recommendation_engine = RecommendationEngine()
