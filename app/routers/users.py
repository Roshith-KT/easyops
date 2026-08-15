from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..database import get_db
from ..dependencies import admin_user, current_user
from ..models import AuditLog, User
from ..schemas import UserCreateInput, UserUpdateInput, AdminPasswordInput
from ..security import hash_password

router = APIRouter(prefix="/api/users", tags=["users"])


def user_out(u: User) -> dict:
    """Public/safe representation of a user. Never return password data."""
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


def _apply_user_data(user: User, data: dict) -> None:
    staff_id = str(data.get("id", user.staff_id)).strip().lower()
    if not staff_id:
        raise HTTPException(422, "Staff ID is required")

    user.staff_id = staff_id
    user.name = str(data.get("name") or staff_id).strip()
    user.role = str(data.get("role") or "Staff").strip()
    user.department = str(data.get("department") or "sales").strip()
    user.stage = str(data.get("stage") or "all").strip()
    user.phone = str(data.get("phone") or "").strip()
    user.access_label = str(data.get("accessLabel") or "").strip()
    user.access_departments = data.get("accessDepartments") or [user.department]
    user.menu_access = data.get("menuAccess") or []
    user.is_admin = bool(data.get("admin"))
    user.active = data.get("active", True) is not False


@router.get("")
def list_users(_: User = Depends(current_user), db: Session = Depends(get_db)):
    return [
        user_out(u)
        for u in db.scalars(
            select(User).where(User.active.is_(True)).order_by(User.name)
        ).all()
    ]


@router.post("", status_code=201)
def create_user(
    data: UserCreateInput,
    actor: User = Depends(admin_user),
    db: Session = Depends(get_db),
):
    staff_id = data.id.strip().lower()

    if db.scalar(select(User).where(User.staff_id == staff_id)):
        raise HTTPException(409, f"User {staff_id} already exists")

    user = User(
        staff_id=staff_id,
        password_hash=hash_password(data.password),
        name=data.name.strip() or staff_id,
        role=data.role.strip() or "Staff",
        department=data.department.strip() or "sales",
        stage=data.stage.strip() or "all",
        phone=data.phone.strip(),
        access_label=data.accessLabel.strip(),
        access_departments=data.accessDepartments or [data.department.strip() or "sales"],
        menu_access=data.menuAccess or [],
        is_admin=data.admin,
        active=True,
    )
    db.add(user)
    db.flush()

    db.add(AuditLog(
        user_id=actor.id,
        action="user_created",
        target=user.staff_id,
        details={"name": user.name, "admin": user.is_admin},
    ))
    db.commit()
    db.refresh(user)
    return user_out(user)


@router.patch("/{staff_id}")
def update_user(
    staff_id: str,
    data: UserUpdateInput,
    actor: User = Depends(admin_user),
    db: Session = Depends(get_db),
):
    staff_id = staff_id.strip().lower()
    user = db.scalar(select(User).where(User.staff_id == staff_id))
    if not user:
        raise HTTPException(404, f"User {staff_id} not found")

    if data.name is not None:
        user.name = data.name.strip() or user.name
    if data.role is not None:
        user.role = data.role.strip() or user.role
    if data.department is not None:
        user.department = data.department.strip() or user.department
    if data.stage is not None:
        user.stage = data.stage.strip() or user.stage
    if data.phone is not None:
        user.phone = data.phone.strip()
    if data.accessLabel is not None:
        user.access_label = data.accessLabel.strip()
    if data.accessDepartments is not None:
        user.access_departments = data.accessDepartments
    if data.menuAccess is not None:
        user.menu_access = data.menuAccess
    if data.admin is not None:
        if user.id == actor.id and not data.admin:
            raise HTTPException(400, "You cannot remove administrator access from your own account")
        user.is_admin = data.admin
    if data.active is not None:
        if user.id == actor.id and not data.active:
            raise HTTPException(400, "You cannot disable your own account")
        user.active = data.active

    db.add(AuditLog(
        user_id=actor.id,
        action="user_updated",
        target=user.staff_id,
        details=data.model_dump(exclude_none=True),
    ))
    db.commit()
    db.refresh(user)
    return user_out(user)


@router.post("/{staff_id}/password")
def reset_user_password(
    staff_id: str,
    data: AdminPasswordInput,
    actor: User = Depends(admin_user),
    db: Session = Depends(get_db),
):
    staff_id = staff_id.strip().lower()
    user = db.scalar(select(User).where(User.staff_id == staff_id))
    if not user:
        raise HTTPException(404, f"User {staff_id} not found")

    user.password_hash = hash_password(data.new_password)
    db.add(AuditLog(
        user_id=actor.id,
        action="password_reset",
        target=user.staff_id,
    ))
    db.commit()
    return {"ok": True}


@router.delete("/{staff_id}")
def delete_user(
    staff_id: str,
    actor: User = Depends(admin_user),
    db: Session = Depends(get_db),
):
    staff_id = staff_id.strip().lower()
    user = db.scalar(select(User).where(User.staff_id == staff_id))
    if not user:
        raise HTTPException(404, f"User {staff_id} not found")
    if user.id == actor.id:
        raise HTTPException(400, "You cannot delete your own logged-in user")

    # Soft delete: preserve audit/history foreign keys.
    user.active = False
    db.add(AuditLog(
        user_id=actor.id,
        action="user_deleted",
        target=user.staff_id,
    ))
    db.commit()
    return {"ok": True}


@router.put("/sync")
def sync_users(
    data: dict,
    actor: User = Depends(admin_user),
    db: Session = Depends(get_db),
):
    """
    Legacy compatibility endpoint.

    It updates existing users and creates users only when a password is supplied.
    It never disables/deletes users simply because they are absent from the payload.
    New frontend code uses the dedicated CRUD endpoints above.
    """
    users = data.get("users") or []
    changed_ids = []

    for item in users:
        staff_id = str(item.get("id", "")).strip().lower()
        if not staff_id:
            continue

        user = db.scalar(select(User).where(User.staff_id == staff_id))
        raw_password = item.get("password")
        password = str(raw_password).strip() if raw_password else None

        if user is None:
            if not password:
                # Ignore passwordless records from old browser caches rather than
                # rejecting the entire batch.
                continue
            user = User(
                staff_id=staff_id,
                password_hash=hash_password(password),
            )
            db.add(user)
            db.flush()
        elif password:
            user.password_hash = hash_password(password)

        _apply_user_data(user, item)
        changed_ids.append(staff_id)

    db.add(AuditLog(
        user_id=actor.id,
        action="users_synced",
        details={"count": len(changed_ids), "users": changed_ids},
    ))
    db.commit()

    return [
        user_out(u)
        for u in db.scalars(
            select(User).where(User.active.is_(True)).order_by(User.name)
        ).all()
    ]
