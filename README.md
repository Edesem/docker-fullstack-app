# Docker Fullstack App

## Concepts Learned from This Project

#### Django & Django REST Framework

- Completed two LinkedIn Learning courses to build a foundation in Django and Django REST Framework, then reinforced those concepts by applying them in this full-stack project.
- Learned how to structure a Django project, build REST API endpoints, work with models and migrations, and connect the backend to a frontend application.

#### Poetry for Python Dependency Management

- Learned the different use cases for Poetry, pipx, and pip when managing Python dependencies and development tools.
- Gained experience managing project dependencies in a more consistent and reproducible way.

#### Docker & Docker Compose

- Learned the fundamentals of Docker, including containers, images, volumes, base images, and Dockerfiles.
- Learned how to use Docker Compose to orchestrate multiple services, including the Django backend, React frontend, and PostgreSQL database.
- Built a containerised development environment with source-code mounting and hot reloading for faster development.

#### CORS & Frontend/Backend Communication

- Learned how CORS works and why it is required when a frontend and backend are running on different origins or ports.
- Configured the Django backend to allow requests from the React/Vite development server.

#### Makefile Automation

- Learned how to use a Makefile to simplify common development commands such as building containers and running database migrations.
- Improved the developer experience by reducing repetitive commands and making the development workflow faster and more consistent.

## About

This repository is a small full-stack example application with a Django REST backend and a React + Vite frontend (a simple product store/demo).

- Backend: Django REST API (backend/)
- Frontend: React + Vite (frontend/)
- Database: PostgreSQL
- Container orchestration: Docker Compose

Repository structure

- [backend/](/backend/) - Django project and REST API (app: `store`). See [backend/demo/settings.py](/backend/demo/settings.py).
- [frontend/](/frontend) - React + Vite frontend. See [frontend/package.json](/frontend/package.json).

## Overview

The application is designed to run through Docker Compose.

The frontend is available at:

- http://localhost:5173

The Django backend is available at:

- http://localhost:8000

The products API is available at:

- http://localhost:8000/api/v1/products/

The backend connects to PostgreSQL through the Docker Compose service name rather than localhost.

## Requirements

You only need:

- Docker
- Git

You do not need to install Python, Node.js, npm, or PostgreSQL locally to run the application.

## Quickstart — development (recommended)

1. Clone the repository

```
git clone https://github.com/Edesem/docker-fullstack-app.git
cd docker-fullstack-app
```

2. Build the application

```
make build
make migrate
```

3. Once the containers are running, open:

- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- Products API: http://localhost:8000/api/v1/products/

## Database Migrations

When you change Django models, create the migration files and apply them:

```
make migrations
make migrate
```

## Development Workflow

The frontend and backend run as development containers.

Source code can be mounted into the containers so changes are picked up automatically by the Django and Vite development servers.

For normal source-code changes, you should not need to rebuild the Docker images.

Rebuild the containers when changing things such as:

- Dockerfile
- package.json
- package-lock.json
- Python dependency files
- Other files used during the Docker image build

Rebuild and restart with:

```
docker compose up --build
```

## Notes and tips

- **CORS**: The backend settings include CORS allowed origins for Vite's default dev server ports (see `demo/settings.py`). If you host the frontend on a different origin, add it to `CORS_ALLOWED_ORIGINS`.

- **Database**: The repository includes a `db.sqlite3` file; however the Django settings are configured for PostgreSQL by default. If you want to use SQLite for quick local testing, update `demo/settings.py` DATABASES accordingly.

- **API endpoints**: important API routes are defined in [backend/demo/urls.py](/Users/edes/Developer/learning/docker-fullstack-app.worktrees/add-readme-file/backend/demo/urls.py):
  - `GET /api/v1/products/` — list products
  - `POST /api/v1/products/new` — create product
  - `GET|PATCH|DELETE /api/v1/products/<id>/` — retrieve, update, delete
  - `GET /api/v1/products/<id>/stats` — product statistics (demo data)

- **Tests**: Backend contains `store/tests.py` and Django migrations in `backend/store/migrations/`.
