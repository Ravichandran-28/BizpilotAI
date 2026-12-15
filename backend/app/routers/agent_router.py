from fastapi import APIRouter
from backend.app.config import settings
from backend.app.schemas import AIAskRequest, AIAskResponse
from backend.ml.agent_reasoning import agent_reasoning

try:
    from openai import OpenAI
except ImportError:  # pragma: no cover
    OpenAI = None

router = APIRouter(prefix="/agent", tags=["AI Business Agent"])


def build_ai_system_prompt():
    return (
        "You are an elite executive business analyst for a company dashboard. "
        "Answer like a senior strategy consultant and analyst, not a generic chatbot. "
        "Use clear, confident, business-first language. Focus on root cause, financial impact, operational risk, and next actions. "
        "Use INR formatting when discussing money. Keep responses concise but insightful. "
        "Structure responses with: 1) direct answer, 2) business interpretation, 3) 2-4 key insights, 4) recommended actions. "
        "If the user asks about sales, profit, revenue, risk, region, or trend, explain the business meaning in plain English and tell them what to do next."
    )


@router.post("/ask", response_model=AIAskResponse)
def ask_business_agent(req: AIAskRequest):
    if settings.OPENAI_API_KEY and OpenAI is not None:
        try:
            client = OpenAI(api_key=settings.OPENAI_API_KEY, base_url=settings.OPENAI_BASE_URL or None)
            completion = client.chat.completions.create(
                model=settings.OPENAI_MODEL,
                messages=[
                    {"role": "system", "content": build_ai_system_prompt()},
                    {"role": "user", "content": f"Context: {req.module_context or 'Executive dashboard'}\n\nQuestion: {req.prompt}"},
                ],
                temperature=0.4,
                max_tokens=500,
            )
            answer = completion.choices[0].message.content.strip()
            return AIAskResponse(
                prompt=req.prompt,
                answer=answer,
                executive_summary=answer[:220] if answer else "AI summary generated successfully.",
                key_insights=[
                    "AI-generated answer based on current business context.",
                    "Recommendations are tailored to the user's question and dataset context.",
                ],
                recommended_actions=[
                    "Review the AI answer for actionable next steps.",
                    "Use the dashboard metrics to validate the suggestion against live data.",
                ],
                chart_data=None,
            )
        except Exception:
            fallback = agent_reasoning.answer_executive_prompt(req.prompt, {})
            fallback["answer"] = (
                fallback.get("answer", "")
                + "\n\nLive AI is currently unavailable because the OpenAI API key is invalid, expired, or blocked. "
                "Please add a valid key to continue with live ChatGPT responses."
            )
            return AIAskResponse(**fallback)

    res = agent_reasoning.answer_executive_prompt(req.prompt, {})
    return AIAskResponse(**res)
