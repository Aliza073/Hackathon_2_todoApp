from fastapi import Request, HTTPException, status, Depends
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from functools import wraps
import uuid

from ..models.user import User
from ..core.db import get_session
from sqlmodel import Session, select

from .security import SECRET_KEY, ALGORITHM

# Configure OAuth2
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login") # Adjusted tokenUrl

# Mock User object for injection
class AuthenticatedUser:
    def __init__(self, user_id: str, email: str):
        self.id = uuid.UUID(user_id)
        self.email = email

async def get_current_user(request: Request, token: str = Depends(oauth2_scheme), session: Session = Depends(get_session)) -> AuthenticatedUser:
    # In a real implementation, this would validate the session token
    # using Better Auth's backend SDK and return the user data.
    
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated: No token provided",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication credentials",
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        # Fetch user from database to ensure the token is for an existing user
        statement = select(User).where(User.id == uuid.UUID(user_id))
        user = session.exec(statement).first()
        
        if user is None:
             raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found",
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        return AuthenticatedUser(user_id=user_id, email=user.email)
        
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication token",
            headers={"WWW-Authenticate": "Bearer"},
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An internal error occurred: {str(e)}",
        )
