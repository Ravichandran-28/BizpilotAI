import re
from typing import Dict, Any

class NLQueryParser:
    def parse_query(self, query: str) -> Dict[str, Any]:
        q = query.lower().strip()
        
        applied_filters = {}
        intent = "General Analytics Filter"
        summary = f"Parsed query '{query}' and filtered dashboard context."
        
        # Region extraction
        regions = ["chennai", "mumbai", "delhi", "bangalore", "hyderabad", "north america", "europe", "asia pacific", "latin america", "middle east"]
        matched_region = None
        for r in regions:
            if r in q:
                matched_region = r.title()
                break
        if matched_region:
            applied_filters["region"] = matched_region
            intent = f"Filter by Region: {matched_region}"

        # Top N extraction
        top_match = re.search(r"top\s+(\d+)", q)
        if top_match:
            applied_filters["limit"] = int(top_match.group(1))
            intent = f"Display Top {top_match.group(1)} Entities"

        # Entity extraction
        if "customer" in q:
            applied_filters["entity"] = "Customers"
        elif "product" in q:
            applied_filters["entity"] = "Products"
        elif "sale" in q or "revenue" in q:
            applied_filters["entity"] = "Sales & Revenue"
        elif "profit" in q:
            applied_filters["entity"] = "Profitability"
        elif "forecast" in q:
            applied_filters["entity"] = "Predictive Forecast"

        # Year / Comparison extraction
        if "2025" in q and "2026" in q:
            applied_filters["timeframe"] = "YoY Comparison (2025 vs 2026)"
            summary = "Comparing fiscal performance metrics between FY2025 and FY2026."
        elif "quarter" in q or "next month" in q:
            applied_filters["timeframe"] = "Forward Projection (Next Quarter)"

        return {
            "parsed_intent": intent,
            "applied_filters": applied_filters,
            "summary_insight": summary,
            "query_string": query
        }

nl_parser = NLQueryParser()
