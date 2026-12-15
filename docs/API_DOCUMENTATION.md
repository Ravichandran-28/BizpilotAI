# REST API & Swagger Specs Documentation

The **Business Agent AI Dashboard API** provides endpoints for real-time KPI data, AI Business Agent Q&A, ML predictions, customer RFM analytics, fraud anomaly scoring, and report exports.

Interactive Swagger UI documentation is available at:
`http://127.0.0.1:8000/docs`

---

## Authentication APIs (`/api/v1/auth`)

### 1. Login
- **POST** `/api/v1/auth/login`
- **Request Body**:
  ```json
  {
    "email": "ceo@enterprise.ai",
    "password": "YOUR_SEEDED_PASSWORD"
  }
  ```
- **Response** (200 OK):
  ```json
  {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "token_type": "bearer",
    "user": {
      "id": 2,
      "email": "ceo@enterprise.ai",
      "full_name": "Eleanor Vance (CEO)",
      "role": "Executive",
      "is_active": true
    }
  }
  ```

---

## Executive Dashboard APIs (`/api/v1/dashboard`)

### 1. Executive KPIs Overview
- **GET** `/api/v1/dashboard/kpis`
- **Response** (200 OK):
  ```json
  {
    "revenue": 2458900.0,
    "profit": 560400.0,
    "orders_count": 10450,
    "customers_count": 1000,
    "growth_rate": 18.4,
    "conversion_rate": 3.82,
    "average_order_value": 235.3,
    "customer_retention_rate": 84.5,
    "net_profit_margin": 22.79,
    "operating_expenses": 1106505.0,
    "inventory_total_value": 1850000.0,
    "monthly_target_percentage": 92.4
  }
  ```

### 2. Revenue Trend Chart Data
- **GET** `/api/v1/dashboard/charts/revenue-trend`

---

## AI Business Agent APIs (`/api/v1/agent`)

### 1. Ask Executive Question
- **POST** `/api/v1/agent/ask`
- **Request Body**:
  ```json
  {
    "prompt": "Why did revenue decrease?",
    "module_context": "Executive Dashboard"
  }
  ```
- **Response** (200 OK):
  ```json
  {
    "prompt": "Why did revenue decrease?",
    "answer": "Revenue experienced a temporary 4.2% dip in Q2 primarily due to supply chain bottlenecks...",
    "executive_summary": "Root cause analysis attributes 68% of the revenue variance to delayed order fulfillments...",
    "key_insights": [
      "West Region hardware shipments were delayed by 18 days on average.",
      "SaaS Recurring Revenue remained strong (+14.2% YoY growth)."
    ],
    "recommended_actions": [
      "Diversify tier-1 hardware component vendors.",
      "Institute proactive customer success calls."
    ]
  }
  ```

---

## Machine Learning & Forecasting APIs (`/api/v1/predictive`)

### 1. Sales & Revenue Forecast
- **GET** `/api/v1/predictive/forecast/sales`
- **Response**: Multi-period projections with lower and upper confidence bounds (95% CI).

---

## Fraud & Risk Analytics APIs (`/api/v1/fraud`)

### 1. Flagged Fraud Transactions
- **GET** `/api/v1/fraud/overview`
- **Response**: Transaction monitoring data with Isolation Forest risk scores.
