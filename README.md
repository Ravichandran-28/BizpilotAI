# Business Agent AI Dashboard – Executive Decision Intelligence Platform

![Python](https://img.shields.io/badge/Python-3.14-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-green.svg)
![Scikit--Learn](https://img.shields.io/badge/Scikit--Learn-ML-orange.svg)
![React](https://img.shields.io/badge/React-18-cyan.svg)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8.svg)

The **Business Agent AI Dashboard** is an enterprise-grade AI-powered Business Intelligence and Executive Decision Support platform. Designed for CEOs, Business Analysts, Product Managers, and Finance Executives, it acts as an intelligent AI Business Analyst combining interactive data analytics, predictive machine learning models, fraud detection, inventory intelligence, natural language query processing, automated executive reporting, and strategic AI recommendations into one unified application.

---

## 🌟 Key Features & Modules

1. **Executive Dashboard**: Animated KPI cards, Revenue/Profit trend lines, Regional Sales distribution, Sales Funnels, and Solution leaderboards.
2. **AI Business Agent Assistant**: Conversational AI Q&A answering executive questions like *"Why did revenue decrease?"*, *"Predict next month's sales"*, and *"How can profit be improved?"* with diagnostic reasoning and root cause analysis.
3. **Sales Analytics**: Salesperson performance leaderboards, quarterly growth matrices, and revenue heatmaps.
4. **Customer Analytics**: RFM (Recency, Frequency, Monetary) segmentation grid, Churn Prediction scorecards, and Customer Lifetime Value (CLV) distributions.
5. **Finance Dashboard**: Gross & Net margin gauges, Income statement visualizers, Cash Flow statements, and Financial Health Score (91/100).
6. **Inventory Intelligence**: Low stock alerts, Fast vs Slow moving stock classification, Dead stock warnings, and Warehouse utilization analytics.
7. **Fraud Detection & Risk Analytics**: Real-time transaction monitoring powered by **Scikit-Learn Isolation Forest** anomaly scoring (0-100%).
8. **Predictive Analytics & ML Forecasting**: Multi-period forward revenue projections with 95% statistical confidence intervals (Upper/Lower bounds).
9. **AI Recommendation Engine**: Strategic management cards prioritized by ROI Business Impact ($) and Confidence Score (%).
10. **Executive Report Generator**: Instant preview and downloadable PDF, PowerPoint (PPTX), and Excel (XLSX) summaries.
11. **Natural Language Analytics**: Plain English search bar query parser (e.g. *"Show sales in Chennai"*).
12. **Auth & Role-Based Access Control**: JWT Authentication supporting Admin, Executive, Business Analyst, and Manager roles.

---

## 📁 Repository Structure

```
Business Agent/
├── backend/
│   ├── app/
│   │   ├── main.py                  # FastAPI Application Entry
│   │   ├── config.py                # Configuration & JWT Settings
│   │   ├── database.py              # Database Session Engine
│   │   ├── models.py                # SQLAlchemy Models (Users, Sales, Products, Customers, Regions, Fraud, Recommendations)
│   │   ├── schemas.py               # Pydantic Schemas
│   │   ├── auth.py                  # JWT Auth & Security
│   │   └── routers/                 # 12 Modular REST API Routers
│   ├── ml/
│   │   ├── forecaster.py            # ML Sales & Revenue Forecaster (95% CI Bounds)
│   │   ├── fraud_detector.py        # ML Isolation Forest Anomaly Score Model
│   │   ├── churn_predictor.py       # Customer Churn Classifier Model
│   │   ├── recommendation_engine.py # ROI & Impact Scoring Engine
│   │   ├── nl_query_engine.py       # Natural Language Query Parser
│   │   └── agent_reasoning.py       # AI Business Agent Reasoning Pipeline
│   ├── seed_data.py                 # Seeds 1,000 Customers, 500 Products, 10,000+ Sales Records
│   └── requirements.txt             # Python Backend Dependencies
├── frontend/                        # React + TypeScript + Vite Source Files
├── static/
│   └── index.html                   # Standalone Pre-Rendered Executable Web Application SPA
├── docs/                            # Enterprise Project Documentation
│   ├── BRD.md                       # Business Requirement Document
│   ├── SRS.md                       # Software Requirement Specification
│   ├── DATABASE_SCHEMA_ERD.md       # Database Schema & ER Diagram
│   ├── ARCHITECTURE.md              # System Architecture & Component Diagram
│   ├── API_DOCUMENTATION.md         # REST API & Swagger Specs
│   ├── INSTALLATION_DEPLOYMENT.md   # Setup & Deployment Guide
│   └── WIREFRAMES_UI_SPECS.md       # UI Design Specs & Wireframe Layouts
└── README.md                        # Master Documentation
```

---

## 🚀 Quick Start Guide

### 1. Install Python Dependencies
```bash
pip install -r backend/requirements.txt
```

### 2. Seed Database with 10,000+ Records
```bash
$env:PYTHONPATH="."
python -m backend.seed_data
```

### 3. Launch FastAPI Server
```bash
python -m uvicorn backend.app.main:app --reload --port 8000
```

### 4. Access Application in Browser
- **Executive Dashboard**: [http://127.0.0.1:8000/static/index.html](http://127.0.0.1:8000/static/index.html)
- **API Swagger Specs**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

---

## 🔐 Seeded Accounts

The database seeder creates sample accounts with random one-time passwords and prints them to the terminal. Store those passwords securely; they are not included in the repository. Set the `SECRET_KEY` environment variable to a securely generated value before deploying the application.
