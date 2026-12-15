# Foundation architecture

- frontend/src/app: route composition and motion setup
- frontend/src/layouts: common public layout
- frontend/src/components: shared UI and optional 3D scene boundary
- frontend/src/pages: route views
- frontend/src/services: typed API client
- backend/app/core: settings, error handlers
- backend/app/database: SQLAlchemy engine and session lifecycle
- backend/app/api: versioned endpoints
- backend/alembic: schema revision history

The root Compose configuration is for local development, not a hardened
production deployment. The database is not exposed publicly. FastAPI serves
liveness and readiness separately, so a temporary database outage does not
hide process health. No tables are needed yet; the initial Alembic revision
establishes the migration baseline for subsequent business tables.

DATABASE_URL accepts PostgreSQL URLs with the psycopg driver; hosted database
URLs should use SSL as required by the provider. CORS_ORIGINS is a JSON list
of exact origins, without trailing slashes. Configure actual HTTPS domains
only at deployment. VITE_API_URL is public and must never contain secrets.

Motion integration registers ScrollTrigger once, feeds Lenis from GSAP's
ticker, refreshes after route changes and destroys its listeners on unmount.
Reduced-motion preferences disable Lenis and should also be respected by
future cinematic timelines. React Three Fiber is available for future scenes;
the foundation renders no resource-heavy canvas unless explicitly mounted.

The homepage and story route are starter views, not completed public pages.
Logo integration, actual menus, outlet data, enquiries, authentication,
admin functionality and cinematic frames belong to later phases.
