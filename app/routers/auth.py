from fastapi import APIRouter, Depends, HTTPException, Request, Response
from sqlalchemy import select
from sqlalchemy.orm import Session
from ..config import settings
from ..database import get_db
from ..dependencies import current_user
from ..models import AuditLog, User
from ..schemas import LoginInput, PasswordInput
from ..security import hash_password, new_session, revoke_session, verify_password
from .users import user_out

router = APIRouter(prefix="/api/auth", tags=["authentication"])


@router.post("/login")
def login(data: LoginInput, response: Response, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.staff_id == data.staff_id.strip().lower(), User.active.is_(True)))
    if not user or not verify_password(data.password, user.password_hash):
        raise HTTPException(401, "Invalid staff ID or password")
    token = new_session(db, user)
    response.set_cookie("easyops_session", token, httponly=True, secure=settings.production, samesite="lax", max_age=settings.session_hours * 3600, path="/")
    db.add(AuditLog(user_id=user.id, action="login", target=user.staff_id)); db.commit()
    return {"user": user_out(user)}


@router.post("/logout", status_code=204)
def logout(request: Request, response: Response, db: Session = Depends(get_db)):
    revoke_session(db, request.cookies.get("easyops_session"))
    response.status_code = 204
    response.delete_cookie("easyops_session", path="/")


@router.get("/me")
def me(user: User = Depends(current_user)):
    return user_out(user)


@router.post("/change-password", status_code=204)
def change_password(data: PasswordInput, user: User = Depends(current_user), db: Session = Depends(get_db)):
    if not verify_password(data.current_password, user.password_hash):
        raise HTTPException(400, "Current password is incorrect")
    user.password_hash = hash_password(data.new_password)
    db.add(AuditLog(user_id=user.id, action="password_changed", target=user.staff_id)); db.commit()
