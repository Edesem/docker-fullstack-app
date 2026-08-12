.PHONY: up down build logs migrations migrate shell

up:
	docker compose up -d 

build:
	docker compose up -d --build

down:
	docker compose down

logs:
	docker compose logs -f

migrations:
	docker compose exec backend python manage.py makemigrations

migrate:
	docker compose exec backend python manage.py migrate

shell:
	docker compose exec backend python manage.py shell