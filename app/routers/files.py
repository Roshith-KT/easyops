from fastapi import APIRouter, Depends, File, HTTPException, Response, UploadFile
from sqlalchemy import select
from sqlalchemy.orm import Session
from ..config import settings
from ..database import get_db
from ..dependencies import current_user
from ..models import Attachment, AuditLog, User

router = APIRouter(prefix="/api/files", tags=["attachments"])
ALLOWED = {"catalogue", "procurement", "sales-invoice", "ledger", "official-document", "upcoming-project", "complaint"}


@router.put("/{bucket}/{record_id}")
async def upload(bucket: str, record_id: str, file: UploadFile = File(...), user: User = Depends(current_user), db: Session = Depends(get_db)):
    if bucket not in ALLOWED: raise HTTPException(404, "Unknown attachment type")
    content = await file.read(settings.max_upload_mb * 1024 * 1024 + 1)
    if len(content) > settings.max_upload_mb * 1024 * 1024: raise HTTPException(413, "File is too large")
    row = db.scalar(select(Attachment).where(Attachment.bucket == bucket, Attachment.record_id == record_id))
    if not row: row = Attachment(bucket=bucket, record_id=record_id); db.add(row)
    row.filename, row.content_type, row.content, row.uploaded_by = file.filename or "attachment", file.content_type or "application/octet-stream", content, user.id
    db.add(AuditLog(user_id=user.id, action="file_uploaded", target=f"{bucket}/{record_id}")); db.commit()
    return {"filename": row.filename, "size": len(content)}


@router.get("/{bucket}/{record_id}")
def download(bucket: str, record_id: str, _: User = Depends(current_user), db: Session = Depends(get_db)):
    row = db.scalar(select(Attachment).where(Attachment.bucket == bucket, Attachment.record_id == record_id))
    if not row: raise HTTPException(404, "File not found")
    return Response(row.content, media_type=row.content_type, headers={"Content-Disposition": f'inline; filename="{row.filename}"'})


@router.delete("/{bucket}/{record_id}", status_code=204)
def remove(bucket: str, record_id: str, user: User = Depends(current_user), db: Session = Depends(get_db)):
    row = db.scalar(select(Attachment).where(Attachment.bucket == bucket, Attachment.record_id == record_id))
    if row:
        db.delete(row); db.add(AuditLog(user_id=user.id, action="file_deleted", target=f"{bucket}/{record_id}")); db.commit()

