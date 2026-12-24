#!/bin/sh
set -eu

if [ -n "${DJANGO_STATIC_ROOT:-}" ]; then
  mkdir -p "$DJANGO_STATIC_ROOT"
fi

if [ -n "${DJANGO_MEDIA_ROOT:-}" ] && [ "$DJANGO_MEDIA_ROOT" != "/app/mediafiles" ]; then
  mkdir -p "$DJANGO_MEDIA_ROOT"
  if [ -z "$(ls -A "$DJANGO_MEDIA_ROOT")" ] && [ -d /app/mediafiles ]; then
    cp -a /app/mediafiles/. "$DJANGO_MEDIA_ROOT/"
  fi
fi
python manage.py makemigrations --noinput
python manage.py migrate --noinput
python manage.py seed_mockups

if [ "${DJANGO_COLLECTSTATIC:-0}" = "1" ]; then
  python manage.py collectstatic --noinput
fi

exec "$@"
