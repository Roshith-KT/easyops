import hashlib
import secrets
from datetime import datetime, timedelta, timezone
from pwdlib import PasswordHash
from sqlalchemy import delete, select
from sqlalchemy.orm import Session
from .config import settings
from .models import LoginSession, User

passwords = PasswordHash.recommended()


def hash_password(value: str) -> str:
    return passwords.hash(value)


def verify_password(value: str, digest: str) -> bool:
    return passwords.verify(value, digest)


def token_digest(token: str) -> str:
    return hashlib.sha256((settings.secret_key + token).encode()).hexdigest()


def new_session(db: Session, user: User) -> str:
    token = secrets.token_urlsafe(48)
    expires = datetime.now(timezone.utc) + timedelta(hours=settings.session_hours)
    db.add(LoginSession(token_hash=token_digest(token), user_id=user.id, expires_at=expires))
    db.commit()
    return token


def revoke_session(db: Session, token: str | None) -> None:
    if token:
        db.execute(delete(LoginSession).where(LoginSession.token_hash == token_digest(token)))
        db.commit()


def resolve_session(db: Session, token: str | None) -> User | None:
    if not token:
        return None
    now = datetime.now(timezone.utc)
    session = db.scalar(select(LoginSession).where(LoginSession.token_hash == token_digest(token)))
    if not session:
        return None
    expires = session.expires_at if session.expires_at.tzinfo else session.expires_at.replace(tzinfo=timezone.utc)
    if expires <= now:
        db.delete(session); db.commit(); return None
    user = db.get(User, session.user_id)
    if not user or not user.active:
        return None
    session.last_seen_at = now
    db.commit()
    return user

