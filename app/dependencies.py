from fastapi import Cookie, Depends, HTTPException
from sqlalchemy.orm import Session
from .database import get_db
from .models import User
from .security import resolve_session


def current_user(easyops_session: str | None = Cookie(default=None), db: Session = Depends(get_db)) -> User:
    user = resolve_session(db, easyops_session)
    if not user:
        raise HTTPException(401, "Login required")
    return user


def admin_user(user: User = Depends(current_user)) -> User:
    if not user.is_admin:
        raise HTTPException(403, "Administrator access required")
    return user

