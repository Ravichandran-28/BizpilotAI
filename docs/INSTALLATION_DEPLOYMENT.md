# Installation & Deployment Guide

## Business Agent AI Dashboard – Executive Decision Intelligence Platform

This guide provides step-by-step instructions to install, seed, run locally, and deploy the application in production environments.

---

## 1. Prerequisites
- **Python**: Version 3.10+ (Python 3.14 recommended).
- **Node.js** *(Optional for React Vite build)*: Version 18.0+.
- **Database**: SQLite (built-in zero configuration) or PostgreSQL 14+.

---

## 2. Quick Start (Instant Python Execution)

### Step 1: Install Backend Dependencies
Open PowerShell or Terminal in the root directory:
```bash
pip install -r backend/requirements.txt
```

### Step 2: Seed Database
Populate 1,000 Customers, 500 Products, 10 Regions, 10,000+ Sales, Fraud records, and AI Recommendations:
```bash
$env:PYTHONPATH="."
python -m backend.seed_data
```

### Step 3: Launch FastAPI Server
```bash
$env:SECRET_KEY = python -c "import secrets; print(secrets.token_urlsafe(32))"
python -m uvicorn backend.app.main:app --reload --port 8000
```

### Step 4: Open Application in Browser
- **Dashboard Interface**: Navigate to [http://127.0.0.1:8000/static/index.html](http://127.0.0.1:8000/static/index.html)
- **API Swagger Documentation**: Navigate to [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

---

## 3. Seeded Accounts and Secret Key

The database seeder creates sample accounts for all four role types with random one-time passwords printed in the terminal. Store those passwords securely; they are not committed to the repository.

Set a strong, unique `SECRET_KEY` in the environment before starting the application. If it is not set, a temporary random key is generated at startup and existing tokens will no longer work after a restart.

---

## 4. Production Cloud Deployment (Docker)

To deploy using Docker & Gunicorn:
```dockerfile
FROM python:3.14-slim
WORKDIR /app
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "backend.app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```
Build & run container:
```bash
docker build -t business-agent-ai .
docker run -p 8000:8000 business-agent-ai
```
