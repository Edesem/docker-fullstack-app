# Docker Fullstack App

This repository is a small full-stack example application with a Django REST backend and a React + Vite frontend (a simple product store/demo).

- Backend: Django REST API (backend/)
- Frontend: React + Vite (frontend/)

Repository structure

- [backend/](/Users/edes/Developer/learning/docker-fullstack-app.worktrees/add-readme-file/backend) - Django project and REST API (app: `store`). See [backend/demo/settings.py](/Users/edes/Developer/learning/docker-fullstack-app.worktrees/add-readme-file/backend/demo/settings.py).
- [frontend/](/Users/edes/Developer/learning/docker-fullstack-app.worktrees/add-readme-file/frontend) - React + Vite frontend. See [frontend/package.json](/Users/edes/Developer/learning/docker-fullstack-app.worktrees/add-readme-file/frontend/package.json).

Overview

The frontend communicates with the backend API at:

- http://localhost:8000/api/v1/products/

This base URL is used in [frontend/src/api/products.js](/Users/edes/Developer/learning/docker-fullstack-app.worktrees/add-readme-file/frontend/src/api/products.js).

The Django backend is configured (by default) to use PostgreSQL. A Compose file for launching a primary and replica PostgreSQL is provided at:

- [backend/compose.database.yml](/Users/edes/Developer/learning/docker-fullstack-app.worktrees/add-readme-file/backend/compose.database.yml)

Requirements

- Python 3.12+ (backend)
- Node.js (recent LTS) + npm (frontend)
- Docker & Docker Compose (optional, for running PostgreSQL via the provided compose file)

Quickstart — development (recommended)

1. Start the database (optional but recommended)

   From the `backend/` directory you can start the provided PostgreSQL compose stack:

   cd backend
   docker compose -f compose.database.yml up -d

   This will start a primary Postgres on port 5432 and a replica on 6543 (see the compose file for details).

2. Backend (Django)

   - Option A: Using pip (requirements file generated from poetry)

     cd backend
     python -m venv .venv
     source .venv/bin/activate
     pip install -r requirements-from-poetry.txt

   - Option B: Using poetry

     cd backend
     poetry install

   Configure environment variables if you changed the DB settings in the compose file or are using a different DB host/credentials. The defaults (in `demo/settings.py`) are:

   - DATABASE_NAME: shop_db
   - DATABASE_USER: db_user
   - DATABASE_PASSWORD: db_password
   - DATABASE_HOST: 127.0.0.1
   - DATABASE_PORT: 5432

   Apply migrations and start the development server:

     python manage.py migrate
     python manage.py runserver 0.0.0.0:8000

   Optionally create a superuser:

     python manage.py createsuperuser

3. Frontend (React + Vite)

   cd frontend
   npm install
   npm run dev

   Open the dev server (Vite) in the browser (usually http://localhost:5173). The frontend expects the API at http://localhost:8000 — update [frontend/src/api/products.js] if your backend runs at a different host/port.

Notes and tips

- CORS: The backend settings include CORS allowed origins for Vite's default dev server ports (see `demo/settings.py`). If you host the frontend on a different origin, add it to `CORS_ALLOWED_ORIGINS`.

- Database: The repository includes a `db.sqlite3` file; however the Django settings are configured for PostgreSQL by default. If you want to use SQLite for quick local testing, update `demo/settings.py` DATABASES accordingly.

- API endpoints: important API routes are defined in [backend/demo/urls.py](/Users/edes/Developer/learning/docker-fullstack-app.worktrees/add-readme-file/backend/demo/urls.py):
  - `GET /api/v1/products/` — list products
  - `POST /api/v1/products/new` — create product
  - `GET|PATCH|DELETE /api/v1/products/<id>/` — retrieve, update, delete
  - `GET /api/v1/products/<id>/stats` — product statistics (demo data)

- Tests: Backend contains `store/tests.py` and Django migrations in `backend/store/migrations/`.

Contributing

Contributions are welcome. Open an issue or submit a PR with a clear description of your changes and the problem they solve.

License

This repository does not include an explicit license file. Add a LICENSE if you want to make the license explicit.

Contact

If anything is unclear or you want help running the project locally, mention the platform and exact commands you ran and paste any error output.
