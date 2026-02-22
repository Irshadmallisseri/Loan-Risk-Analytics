#!/usr/bin/env sh
set -e

if [ "${TRAIN_ON_STARTUP}" = "1" ] || [ ! -f "${MODEL_PATH:-/app/model/model.pkl}" ]; then
  python -m model.train
fi

exec uvicorn app.main:app --host 0.0.0.0 --port 8000