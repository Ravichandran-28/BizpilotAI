from fastapi import APIRouter
from backend.app.schemas import NLQueryRequest, NLQueryResponse
from backend.ml.nl_query_engine import nl_parser

router = APIRouter(prefix="/nl-query", tags=["Natural Language Analytics"])

@router.post("/parse", response_model=NLQueryResponse)
def parse_natural_language_query(req: NLQueryRequest):
    parsed = nl_parser.parse_query(req.query)
    
    # Generate sample dynamic result set matching query
    sample_results = [
        {"item": "Chennai Regional Sales", "metric": "$480,000 Revenue", "status": "Above Target (+14%)"},
        {"item": "Top Customer #1 - Global Enterprise Tech", "metric": "$124,000 Sales", "status": "VIP Segment"},
        {"item": "Top Customer #2 - Apex Logistics", "metric": "$98,500 Sales", "status": "VIP Segment"}
    ]
    
    return {
        "parsed_intent": parsed["parsed_intent"],
        "applied_filters": parsed["applied_filters"],
        "summary_insight": parsed["summary_insight"],
        "results": sample_results
    }
