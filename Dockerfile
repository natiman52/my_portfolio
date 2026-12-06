FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY docker/entrypoint.sh /entrypoint.sh
COPY . .
RUN sed -i 's/\r$//' /entrypoint.sh \
    && chmod +x /entrypoint.sh \
    && mkdir -p /var/www/natiman.dev/static /var/www/natiman.dev/media \
    && DJANGO_STATIC_ROOT=/var/www/natiman.dev/static \
       DJANGO_MEDIA_ROOT=/var/www/natiman.dev/media \
       DJANGO_STATICFILES_STORAGE=whitenoise.storage.CompressedStaticFilesStorage \
       python manage.py collectstatic --noinput

EXPOSE 8000

ENTRYPOINT ["/entrypoint.sh"]
CMD ["gunicorn", "framework.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "3"]
