from contextlib import asynccontextmanager
from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy import select
from .config import settings
from .database import Base, SessionLocal, engine
from .models import User
from .routers import auth, files, state, users
from .security import hash_password


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(engine)
    with SessionLocal() as db:
        admin = db.scalar(select(User).where(User.staff_id == settings.bootstrap_admin_id.lower()))
        if not admin:
            db.add(User(staff_id=settings.bootstrap_admin_id.lower(), password_hash=hash_password(settings.bootstrap_admin_password), name=settings.bootstrap_admin_name, role="Administrator", department="admin", stage="all", is_admin=True, access_departments=["sales", "purchase", "packing", "billing", "delivery", "admin"], menu_access=["dashboard", "workflow", "reports", "officialDocuments", "creditCollection", "outsourcing", "products", "upcomingProjects", "complaints", "performance", "staffReview", "field", "messages", "dailyJobs", "attendance", "profile", "eventLog", "users", "enableNotifications", "changePassword"])); db.commit()
    yield


app = FastAPI(title="EasyOps", version="2.0.0", lifespan=lifespan, docs_url="/api/docs", redoc_url=None)
app.add_middleware(GZipMiddleware, minimum_size=1000)
if settings.production: app.add_middleware(TrustedHostMiddleware, allowed_hosts=["*"])
app.include_router(auth.router); app.include_router(users.router); app.include_router(state.router); app.include_router(files.router)


@app.get("/health")
def health(): return {"ok": True, "service": "easyops"}


frontend = Path(__file__).resolve().parent.parent / "frontend"
app.mount("/", StaticFiles(directory=frontend, html=True), name="frontend")

