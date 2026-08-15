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
    # Never return password hashes/passwords to the browser.
    return {
        "id": u.staff_id,
        "name": u.name,
        "role": u.role,
        "department": u.department,
        "stage": u.stage,
        "phone": u.phone,
        "admin": u.is_admin,
        "active": u.active,
        "accessLabel": u.access_label,
        "accessDepartments": u.access_departments or [],
        "menuAccess": u.menu_access or [],
    }


def _apply_user_data(user: User, item: dict, password: str | None = None) -> None:
    staff_id = str(item.get("id", "")).strip().lower()
    user.staff_id = staff_id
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
    if password is not None:
        if len(password) < 10:
            raise HTTPException(422, f"Password for {staff_id} must contain at least 10 characters")
        user.password_hash = hash_password(password)


@router.get("")
def list_users(_: User = Depends(current_user), db: Session = Depends(get_db)):
    return [user_out(u) for u in db.scalars(select(User).where(User.active.is_(True)).order_by(User.name)).all()]


@router.put("/sync")
def sync_users(data: UserSyncInput, actor: User = Depends(admin_user), db: Session = Depends(get_db)):
    """
    Backward-compatible bulk user save used by the legacy frontend.

    Important: this endpoint no longer disables database users merely because
    they were missing from the browser payload. PostgreSQL is authoritative;
    an incomplete browser payload must never deactivate accounts.
    """
    changed_ids: list[str] = []

    for item in data.users:
        staff_id = str(item.get("id", "")).strip().lower()
        if not staff_id:
            continue

        user = db.scalar(select(User).where(User.staff_id == staff_id))
        raw_password = item.get("password")
        password = str(raw_password).strip() if raw_password else None

        if user is None:
            if not password:
                raise HTTPException(422, f"A password is required when creating user {staff_id}")
            user = User(staff_id=staff_id, password_hash="")
            db.add(user)
            db.flush()
            _apply_user_data(user, item, password=password)
        else:
            _apply_user_data(user, item, password=password if password else None)

        changed_ids.append(staff_id)

    db.add(AuditLog(
        user_id=actor.id,
        action="users_synced",
        details={"count": len(changed_ids), "users": changed_ids},
    ))
    db.commit()

    return [user_out(u) for u in db.scalars(select(User).where(User.active.is_(True)).order_by(User.name)).all()]
