from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session
from ..database import get_db
from ..dependencies import current_user
from ..models import AuditLog, SharedState, User
from ..schemas import StateInput

router = APIRouter(prefix="/api/state", tags=["shared application data"])
BLOCKED = {"easyops-staff-v1"}


@router.get("")
def all_state(_: User = Depends(current_user), db: Session = Depends(get_db)):
    return {row.key: {"value": row.value, "revision": row.revision} for row in db.scalars(select(SharedState)).all()}


@router.put("/{key}")
def put_state(key: str, data: StateInput, user: User = Depends(current_user), db: Session = Depends(get_db)):
    if key in BLOCKED or not (key.startswith("easyops-") or key.startswith("showroom-")):
        raise HTTPException(400, "Reserved state key")
    row = db.get(SharedState, key)
    if row:
        row.value, row.revision, row.updated_by = data.value, row.revision + 1, user.id
    else:
        row = SharedState(key=key, value=data.value, revision=1, updated_by=user.id); db.add(row)
    db.add(AuditLog(user_id=user.id, action="state_updated", target=key)); db.commit(); db.refresh(row)
    return {"revision": row.revision}

