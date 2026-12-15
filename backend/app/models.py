from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from backend.app.database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String, nullable=False)
    role = Column(String, default="Executive")  # Admin, Executive, Business Analyst, Manager
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class Region(Base):
    __tablename__ = "regions"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    code = Column(String)
    target_revenue = Column(Float, default=1000000.0)
    manager_name = Column(String)

class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    sku = Column(String, unique=True)
    category = Column(String, index=True)
    price = Column(Float)
    cost = Column(Float)
    stock_quantity = Column(Integer, default=100)
    min_reorder_level = Column(Integer, default=20)
    warehouse_location = Column(String, default="Main Warehouse")

class Customer(Base):
    __tablename__ = "customers"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String)
    region_id = Column(Integer, ForeignKey("regions.id"))
    customer_segment = Column(String, default="Regular")  # VIP, Regular, At-Risk, New
    rfm_score = Column(String, default="3-3-3")
    clv_score = Column(Float, default=5000.0)
    churn_probability = Column(Float, default=0.15)
    created_at = Column(DateTime, default=datetime.utcnow)

    region = relationship("Region")

class Sale(Base):
    __tablename__ = "sales"
    id = Column(Integer, primary_key=True, index=True)
    order_number = Column(String, unique=True, index=True)
    customer_id = Column(Integer, ForeignKey("customers.id"))
    product_id = Column(Integer, ForeignKey("products.id"))
    region_id = Column(Integer, ForeignKey("regions.id"))
    salesperson_name = Column(String, default="Direct Sales")
    quantity = Column(Integer, default=1)
    unit_price = Column(Float)
    total_amount = Column(Float)
    cost_amount = Column(Float)
    profit = Column(Float)
    order_date = Column(DateTime, default=datetime.utcnow, index=True)
    status = Column(String, default="Completed")  # Completed, Pending, Cancelled

    customer = relationship("Customer")
    product = relationship("Product")
    region = relationship("Region")

class FraudRecord(Base):
    __tablename__ = "fraud_records"
    id = Column(Integer, primary_key=True, index=True)
    transaction_id = Column(String, unique=True, index=True)
    customer_id = Column(Integer, ForeignKey("customers.id"))
    region_id = Column(Integer, ForeignKey("regions.id"))
    amount = Column(Float)
    risk_score = Column(Float)  # 0.0 to 100.0
    fraud_probability = Column(Float)  # 0.0 to 1.0
    is_flagged = Column(Boolean, default=False)
    fraud_category = Column(String, default="Payment Anomaly")  # High Velocity, IP Mismatch, Payment Anomaly
    created_at = Column(DateTime, default=datetime.utcnow)

    customer = relationship("Customer")
    region = relationship("Region")

class ForecastRecord(Base):
    __tablename__ = "forecast_records"
    id = Column(Integer, primary_key=True, index=True)
    target_metric = Column(String, index=True)  # Revenue, Sales, Demand, Profit
    period = Column(String)  # 2026-Q3, 2026-08, etc.
    predicted_value = Column(Float)
    lower_bound = Column(Float)
    upper_bound = Column(Float)
    confidence = Column(Float, default=0.95)
    model_name = Column(String, default="Prophet-Ensemble")
    created_at = Column(DateTime, default=datetime.utcnow)

class Recommendation(Base):
    __tablename__ = "recommendations"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    category = Column(String, default="Marketing")  # Marketing, Inventory, Pricing, Retention, Operations
    description = Column(Text)
    business_impact = Column(String)  # e.g., "+$150,000 Revenue"
    confidence_score = Column(Float)  # 0.0 to 100.0
    recommended_action = Column(Text)
    status = Column(String, default="Active")  # Active, Approved, Dismissed
    created_at = Column(DateTime, default=datetime.utcnow)

class AIConversation(Base):
    __tablename__ = "ai_conversations"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    prompt = Column(Text, nullable=False)
    response = Column(Text, nullable=False)
    module_context = Column(String, default="Executive Dashboard")
    timestamp = Column(DateTime, default=datetime.utcnow)
