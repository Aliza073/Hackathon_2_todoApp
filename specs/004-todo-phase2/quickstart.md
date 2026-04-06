# Quickstart Guide: Phase II - Full-Stack Web Todo App

This document provides instructions for setting up and running the Phase II web application.

## Prerequisites
- **Python 3.11+**
- **Node.js 18+** & **npm/yarn**
- **Neon Serverless PostgreSQL Account** (to provide connection strings)

## 1. Environment Setup
Create a `.env` file in the root with:
```env
DATABASE_URL=postgresql://user:password@neon-host:5432/dbname?sslmode=require
BETTER_AUTH_SECRET=your-secret-here
BETTER_AUTH_URL=http://localhost:3000
```

## 2. Backend Setup
```bash
cd backend
python -m venv .venv
# On Windows:
.venv\Scripts\activate
# On macOS/Linux:
source .venv/bin/activate
pip install fastapi sqlmodel uvicorn psycopg2-binary
uvicorn src.main:app --reload
```

## 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 4. Interaction Flow
1. Visit `http://localhost:3000/signup` to create an account.
2. Sign in to reach the dashboard (`/`).
3. Add todos in the input field.
4. Toggle or delete tasks directly in the list.
