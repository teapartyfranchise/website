# Tea Party — CHEERS WITH US

Premium cinematic café and restaurant franchise website.

## Phase 1: application foundation

React / TypeScript / Vite / Tailwind frontend; React Router, GSAP ScrollTrigger,
Lenis and Three.js / React Three Fiber dependencies. FastAPI, SQLAlchemy 2,
Alembic and PostgreSQL backend. No production content or cinematic footage yet.

## Local development with Docker

Requires Docker Engine and the Compose plugin. Copy .env.example to .env and
replace POSTGRES_PASSWORD with a strong URL-safe **local-only** password.
Run:

```sh
docker compose up --build
```

Frontend: http://localhost:5173
API docs: http://localhost:8000/docs
Liveness: http://localhost:8000/api/v1/health
Database readiness: http://localhost:8000/api/v1/ready

Compose waits for PostgreSQL and runs Alembic before starting the API.
Stop with docker compose down. Database data persists in a named volume.

## Without Docker

Requires Node 22.12+ and Python 3.12+, plus a reachable PostgreSQL database.

```sh
cd frontend
cp .env.example .env
npm install
npm run dev
```

In a separate terminal:

```sh
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Set DATABASE_URL to a real PostgreSQL connection string in .env
alembic upgrade head
uvicorn app.main:app --reload
```

Windows PowerShell virtual environment activation: .venv\Scripts\Activate.ps1

## Validation

Frontend: npm run lint && npm run typecheck && npm run build
Backend: python -m pytest -q (from backend)
Migration: alembic upgrade head && alembic current
Compose: docker compose config --quiet

See docs/FOUNDATION.md for configuration and scope. Do not publish the starter
as the final website. No credentials, paid assets or live domain changes are
included.
