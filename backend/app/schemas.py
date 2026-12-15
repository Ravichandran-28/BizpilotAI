from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# User Schemas
class UserBase(BaseModel):
    email: str
    full_name: str
    role: str = "Executive"

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    is_active: bool
    created_at: datetime
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class LoginRequest(BaseModel):
    email: str
    password: str

# KPI Executive Overview Schema
class ExecutiveKPISchema(BaseModel):
    revenue: float
    profit: float
    orders_count: int
    customers_count: int
    growth_rate: float
    conversion_rate: float
    average_order_value: float
    customer_retention_rate: float
    net_profit_margin: float
    operating_expenses: float
    inventory_total_value: float
    monthly_target_percentage: float

# AI Agent Question / Response
class AIAskRequest(BaseModel):
    prompt: str
    module_context: Optional[str] = "Executive Dashboard"

class AIAskResponse(BaseModel):
    prompt: str
    answer: str
    executive_summary: str
    key_insights: List[str]
    recommended_actions: List[str]
    chart_data: Optional[dict] = None

# Natural Language Query Filter Request
class NLQueryRequest(BaseModel):
    query: str

class NLQueryResponse(BaseModel):
    parsed_intent: str
    applied_filters: dict
    summary_insight: str
    results: list
