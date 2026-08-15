# EasyOps — production FastAPI edition

This project is a single FastAPI application: FastAPI serves the UI, API, authentication, shared data and attachments. PostgreSQL is the production database. It supports many simultaneous browser sessions and works on mobile, tablet and desktop.

## What was converted

The source archive contained four separate pieces: a browser-only application, an Express backend, an incomplete FastAPI backend and a newer one-file FastAPI/SQLite backend. The browser application was the most complete feature set, but stored all records and plaintext passwords per device in `localStorage`/IndexedDB. The new edition keeps that complete UI while moving authentication, users, application state and files to the server.

Included workflows: dashboard, quotation-to-delivery board, reports, official documents, credit collection, outsourcing, products/prices, upcoming projects, complaints, performance, staff review, field visits, team messages, daily jobs, attendance, user/access administration, event log, profile and password management.

## Architecture

- `frontend/`: the existing responsive interface plus `server-bridge.js`.
- `app/main.py`: application creation, bootstrap administrator and static UI mount.
- `app/models.py`: PostgreSQL/SQLAlchemy tables for users, sessions, shared state, audit logs and attachments.
- `app/routers/auth.py`: login, logout, current session and password change.
- `app/routers/users.py`: server-backed user/access management.
- `app/routers/state.py`: shared business data persistence.
- `app/routers/files.py`: server-backed uploads/downloads.
- `app/security.py`: Argon2 password hashes and opaque server-side sessions.
- `migrations/`: Alembic database schema.
- `render.yaml`: Render Blueprint for web service and PostgreSQL.
- `.env.example`: local configuration template; never commit a real `.env`.

## Run locally (Mac, Linux or Windows)

Install Python 3.12 and open a terminal in this folder.

### macOS/Linux

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
alembic upgrade head
uvicorn app.main:app --reload
```

### Windows PowerShell

```powershell
py -3.12 -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
alembic upgrade head
uvicorn app.main:app --reload
```

Open <http://127.0.0.1:8000>. The initial credentials come from `BOOTSTRAP_ADMIN_ID` and `BOOTSTRAP_ADMIN_PASSWORD` in `.env`. Change the password immediately after first login. API documentation is at `/api/docs`; health check is `/health`.

SQLite is used only for convenient local development. Production must use PostgreSQL.

## Deploy on Render

1. Push this folder to a private GitHub repository.
2. In Render, select **New > Blueprint** and connect the repository. Render reads `render.yaml` and creates the web service and PostgreSQL database.
3. Enter a strong value for `BOOTSTRAP_ADMIN_PASSWORD` when Render requests it.
4. Deploy. The build runs `alembic upgrade head`; the start command runs two Gunicorn/Uvicorn workers.
5. Open the Render URL, sign in as `admin`, change the password and create the other users from **Users**.

Do not use Render's ephemeral filesystem for permanent uploads. This edition stores attachments in PostgreSQL so they survive restarts on free hosting. For large-scale use, move attachment bytes to S3/Cloudflare R2 and retain only metadata in PostgreSQL.

## Production operations

- Take automated PostgreSQL backups. A free database may have retention/expiry limitations; check the hosting provider's current terms.
- Keep `SECRET_KEY`, database credentials and initial password only in environment variables.
- Set HTTPS (Render supplies it), never serve production over plain HTTP.
- Run `alembic upgrade head` on every release.
- Monitor `/health`, application error logs, database storage and response time.
- Test restore procedures, not only backups.
- Increase Gunicorn workers or move to a paid instance if CPU/RAM or request latency rises. Twenty concurrent users is a small workload for this architecture, but actual capacity depends on uploads, record volume and host limits.

## Important data behavior

All authenticated users read the shared company dataset. Menu and department access are enforced in the UI; authentication, user administration and file access are enforced by the API. The bridge saves each feature dataset independently, which preserves the existing interface without rewriting nearly 10,000 lines of workflow code. For stricter record-level authorization or high-contention editing, the next engineering phase should replace each bridge dataset with dedicated order/report/message tables and optimistic locking.

## Developer release checklist

1. Create a database backup.
2. Run automated tests and manually exercise every role.
3. Test login/logout, password change and disabled users.
4. Test create/edit/delete for each screen from two devices.
5. Upload and download every supported attachment type.
6. Apply migrations in staging first.
7. Deploy and verify `/health`, login and one write operation.
8. Review logs and database metrics after release.


## User creation fix (August 2026)

The user-management flow is server-authoritative. Creating a user now waits for `PUT /api/users/sync` to succeed before displaying a success message. The browser stores only the sanitized user response; plaintext passwords are not persisted in `localStorage`. New passwords must contain at least 10 characters, matching the API password policy.

The bulk sync endpoint no longer disables database accounts that are absent from an incomplete browser payload. Existing users are therefore not accidentally deactivated by a stale or partial UI list. Password reset from the Admin Users screen also uses the server API and the same 10-character policy.
