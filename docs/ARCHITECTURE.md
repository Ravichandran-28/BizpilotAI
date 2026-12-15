# System Architecture & Component Diagram

## Architecture Overview

```mermaid
graph TD
    User([Executive User / Analyst]) -->|HTTP / REST| Frontend[React / Standalone Executable SPA]
    
    subgraph "Frontend Layer"
        Frontend -->|Global Search| NLBar[Natural Language Query Engine]
        Frontend -->|Tab Views| Modules[Executive, Sales, Customer, Finance, Inventory, Fraud, ML]
        Frontend -->|Interactive Prompts| AgentUI[AI Agent Assistant UI]
    end

    subgraph "Backend API Layer (FastAPI)"
        Frontend -->|REST APIs + JWT| FastAPI[FastAPI Async Server]
        FastAPI --> AuthRouter[Auth & RBAC Middleware]
        FastAPI --> DashRouter[Dashboard Aggregator Router]
        FastAPI --> AgentRouter[AI Business Agent Router]
        FastAPI --> MLRouter[Predictive & Fraud Router]
        FastAPI --> ReportRouter[Report Export Router]
    end

    subgraph "Machine Learning Engine"
        AgentRouter --> AgentReasoning[Agent Diagnostic Engine]
        MLRouter --> Forecaster[Polynomial / Holt-Winters Forecaster]
        MLRouter --> FraudDetector[Isolation Forest Anomaly Detector]
        MLRouter --> ChurnPredictor[RFM Churn Classifier]
        MLRouter --> RecEngine[ROI Recommendation Engine]
    end

    subgraph "Data Storage Layer"
        FastAPI --> SQLAlchemy[SQLAlchemy ORM]
        SQLAlchemy --> Database[(SQLite / PostgreSQL Database)]
    end
```

---

## Component Responsibilities

1. **Client Interface Layer (`static/index.html` & `frontend/`)**:
   - Single Page Application delivering high-performance UI rendered with glassmorphism styling, dark/light theme toggle, and Chart.js dynamic visuals.
   - Communicates asynchronously via REST endpoints.

2. **API & Router Layer (`backend/app/routers/`)**:
   - Modular FastAPI routes handling request validation via Pydantic schemas.
   - JWT authentication enforcing Role-Based Access Control (Admin, Executive, Analyst, Manager).

3. **Machine Learning Suite (`backend/ml/`)**:
   - **Sales & Revenue Forecaster**: Generates forward predictions with 95% upper/lower confidence bounds.
   - **Isolation Forest Fraud Detector**: Computes normalized anomaly risk scores (0-100%).
   - **RFM Churn Predictor**: Calculates customer churn probabilities based on activity signals.
   - **Agent Diagnostic Engine**: Parses natural language executive questions and synthesizes multi-dimensional business explanations.

4. **Persistence Layer (`backend/app/database.py`)**:
   - Relational ORM supporting SQLite for instant local execution and PostgreSQL for cloud enterprise deployment.
