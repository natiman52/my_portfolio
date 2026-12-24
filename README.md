# Natnael Yazachew Portfolio

Dark, gold-accent portfolio rebuilt from the designs in `./designs`.

## Backend

```bash
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_mockups
python manage.py runserver
```

API routes live under `/api/`, including `/api/work/`, `/api/category/`, and `/api/mockup/`.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

The Vite app proxies `/api` and `/media` to Django. For production:

```bash
cd frontend
npm run build
```

The build output is written to `dist/`, which Django serves.

## Docker

Production only. The container serves the built frontend and API on port 8002, and uses the local `db.sqlite3`, `mediafiles/`, and `staticfiles/` paths.

```bash
docker compose -f docker-compose.prod.yml up --build
```


