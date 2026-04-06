from fastapi import APIRouter

from .todos import router as todos_router
from .auth import router as auth_router

router = APIRouter(prefix="/v1")

@router.get("/status")
async def get_status():
    return {"status": "ok", "version": "v1"}

router.include_router(todos_router)
router.include_router(auth_router)
