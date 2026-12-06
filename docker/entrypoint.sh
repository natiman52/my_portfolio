#!/bin/sh
set -eu

if [ -n "${SQLITE_PATH:-}" ] && [ ! -f "$SQLITE_PATH" ] && [ -f /app/db.sqlite3 ]; then
  mkdir -p "$(dirname "$SQLITE_PATH")"
  cp /app/db.sqlite3 "$SQLITE_PATH"
fi

python manage.py migrate --noinput

if [ "${DJANGO_COLLECTSTATIC:-0}" = "1" ]; then
  python manage.py collectstatic --noinput
fi

exec "$@"
