from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session
from ..database import get_db
from ..dependencies import admin_user, current_user
from ..models import AuditLog, User
from ..schemas import UserSyncInput
from ..security import hash_password

router = APIRouter(prefix="/api/users", tags=["users"])


def user_out(u: User) -> dict:
    return {"id": u.staff_id, "name": u.name, "role": u.role, "department": u.department, "stage": u.stage, "phone": u.phone, "admin": u.is_admin, "active": u.active, "accessLabel": u.access_label, "accessDepartments": u.access_departments or [], "menuAccess": u.menu_access or []}


@router.get("")
def list_users(_: User = Depends(current_user), db: Session = Depends(get_db)):
    return [user_out(u) for u in db.scalars(select(User).where(User.active.is_(True)).order_by(User.name)).all()]


@router.put("/sync")
def sync_users(data: UserSyncInput, actor: User = Depends(admin_user), db: Session = Depends(get_db)):
    incoming_ids = set()
    for item in data.users:
        staff_id = str(item.get("id", "")).strip().lower()
        if not staff_id: continue
        incoming_ids.add(staff_id)
        user = db.scalar(select(User).where(User.staff_id == staff_id))
        if not user:
            password = str(item.get("password") or "")
            if len(password) < 10: raise HTTPException(422, f"Password for {staff_id} must contain at least 10 characters")
            user = User(staff_id=staff_id, password_hash=hash_password(password)); db.add(user)
        user.name = str(item.get("name") or staff_id).strip()
        user.role = str(item.get("role") or "Staff")
        user.department = str(item.get("department") or "sales")
        user.stage = str(item.get("stage") or "all")
        user.phone = str(item.get("phone") or "")
        user.access_label = str(item.get("accessLabel") or "")
        user.access_departments = item.get("accessDepartments") or [user.department]
        user.menu_access = item.get("menuAccess") or []
        user.is_admin = bool(item.get("admin"))
        user.active = item.get("active", True) is not False
        if item.get("password") and user.id and str(item["password"]).strip() and not str(item["password"]).startswith("$"):
            user.password_hash = hash_password(str(item["password"]))
    db.flush()
    for existing in db.scalars(select(User)).all():
        if existing.staff_id not in incoming_ids and existing.id != actor.id: existing.active = False
    db.add(AuditLog(user_id=actor.id, action="users_synced", details={"count": len(incoming_ids)})); db.commit()
    return [user_out(u) for u in db.scalars(select(User).where(User.active.is_(True)).order_by(User.name)).all()]

