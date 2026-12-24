FROM node:22-alpine AS frontend

WORKDIR /src/frontend

COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci

COPY frontend/ ./
RUN npm run build


FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY ./entrypoint.sh /entrypoint.sh
COPY . .
COPY --from=frontend /src/dist /app/dist

RUN sed -i 's/\r$//' /entrypoint.sh \
    && chmod +x /entrypoint.sh \
    && mkdir -p /app/staticfiles /app/mediafiles \
    && DJANGO_STATIC_ROOT=/app/staticfiles \
       DJANGO_STATICFILES_STORAGE=whitenoise.storage.CompressedStaticFilesStorage \
       python manage.py collectstatic --noinput

EXPOSE 8000

ENTRYPOINT ["/entrypoint.sh"]
CMD ["gunicorn", "framework.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "3"]
