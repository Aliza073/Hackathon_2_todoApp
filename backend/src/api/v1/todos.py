from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from typing import List
import uuid

from ...core.db import get_session
from ...core.auth_middleware import get_current_user, AuthenticatedUser
from ...models.todo import Todo

router = APIRouter(prefix="/todos", tags=["todos"])

@router.post("/", response_model=Todo, status_code=status.HTTP_201_CREATED)
async def create_todo(
    todo_data: dict, # Simplified for demo, should use a Pydantic schema
    session: Session = Depends(get_session),
    current_user: AuthenticatedUser = Depends(get_current_user)
):
    description = todo_data.get("description")
    if not description:
        raise HTTPException(status_code=400, detail="Description is required")
        
    new_todo = Todo(
        description=description,
        user_id=current_user.id
    )
    session.add(new_todo)
    session.commit()
    session.refresh(new_todo)
    return new_todo

@router.get("/", response_model=List[Todo])
async def get_todos(
    session: Session = Depends(get_session),
    current_user: AuthenticatedUser = Depends(get_current_user)
):
    statement = select(Todo).where(Todo.user_id == current_user.id)
    results = session.exec(statement)
    return results.all()

@router.patch("/{todo_id}", response_model=Todo)
async def update_todo(
    todo_id: uuid.UUID,
    todo_update: dict,
    session: Session = Depends(get_session),
    current_user: AuthenticatedUser = Depends(get_current_user)
):
    todo = session.get(Todo, todo_id)
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    if todo.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to update this todo")
    
    if "description" in todo_update:
        todo.description = todo_update["description"]
    if "is_complete" in todo_update:
        todo.is_complete = todo_update["is_complete"]
        
    session.add(todo)
    session.commit()
    session.refresh(todo)
    return todo

@router.delete("/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_todo(
    todo_id: uuid.UUID,
    session: Session = Depends(get_session),
    current_user: AuthenticatedUser = Depends(get_current_user)
):
    todo = session.get(Todo, todo_id)
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    if todo.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this todo")
    
    session.delete(todo)
    session.commit()
    return None
