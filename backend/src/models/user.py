from typing import Optional, List
from sqlmodel import SQLModel, Field, Relationship
from datetime import datetime
import uuid

from .todo import Todo

class User(SQLModel, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    email: str = Field(unique=True, index=True)
    hashed_password: str = Field()
    created_at: datetime = Field(default_factory=datetime.utcnow)

    # Relationship to Todo
    todos: List["Todo"] = Relationship(back_populates="user")
