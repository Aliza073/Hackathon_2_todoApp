from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from .api.v1.router import router as api_v1_router
from .core.db import init_db

app = FastAPI(title="Evolution of Todo - Phase II")

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    # Basic catch-all for errors not handled by specific handlers
    return JSONResponse(
        status_code=500,
        content={"detail": "An internal server error occurred"},
    )

@app.on_event("startup")
def on_startup():
    # Attempt DB initialization on startup (requires DATABASE_URL)
    try:
        init_db()
    except Exception as e:
        print(f"Skipping DB initialization due to error: {e}")

app.include_router(api_v1_router, prefix="/api")

@app.get("/")
async def root():
    return {"message": "Evolution of Todo Phase II API is running"}
