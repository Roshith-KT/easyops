# Original project analysis

## Original components

| Component | Purpose | Finding |
|---|---|---|
| Root `index.html`, `styles.css`, `app.js` | Complete responsive EasyOps UI | Functional screens, but business data and passwords were browser-local. |
| `easyops-backend/` | Express/PostgreSQL API | Older and covered only a subset of the UI. |
| `easyops-fastapi-backend/` | SQLAlchemy/PostgreSQL API | Cleaner API experiment, still missing newer UI features and not connected to the UI. |
| `easyops-python-server/app.py` | One-file FastAPI/SQLite server | Newer endpoints, but SQLite, bearer tokens, permissive CORS and monolithic design were not a sound multi-user production base. |
| `easyops-mobile-preview.html` and check script | Generated preview/test artifacts | Not needed at runtime and excluded from the production build. |
| `clear-test-data.html` | Development cleanup page | Dangerous/unnecessary in production and excluded. |

## Main risks found

1. Plaintext default passwords existed in client JavaScript and local storage.
2. Every browser held a different dataset, so multiple devices could not collaborate reliably.
3. IndexedDB attachments existed only on the uploading device.
4. Three backends duplicated and contradicted one another.
5. SQLite and local upload directories are unsuitable for a horizontally served free-host deployment.
6. The one-file server allowed `CORS *` with credentials and used a custom bearer token implementation.
7. Generated `__pycache__` files and preview artifacts were included in the archive.
8. No migration-driven unified deployment, health check strategy or release checklist existed.

## Conversion decisions

- One FastAPI deployment serves everything, avoiding CORS entirely.
- PostgreSQL is authoritative in production.
- Passwords use Argon2; browsers receive no password hashes.
- Login uses random opaque tokens held in secure HTTP-only cookies and revocable database sessions.
- Each browser hydrates shared state after authentication; files use authenticated API endpoints.
- User/access changes go through an admin-only endpoint.
- Alembic and a Render Blueprint make deployments repeatable.

