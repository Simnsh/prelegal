#!/bin/bash
set -e

CONTAINER_NAME="prelegal"
IMAGE_NAME="prelegal"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"

if docker ps -q -f "name=^${CONTAINER_NAME}$" | grep -q .; then
  echo "prelegal is already running at http://localhost:8000"
  exit 0
fi

echo "Building prelegal..."
docker build -t "$IMAGE_NAME" "$PROJECT_DIR"

echo "Starting prelegal..."
docker run -d \
  --name "$CONTAINER_NAME" \
  -p 8000:8000 \
  -e SECRET_KEY="$(openssl rand -hex 32)" \
  "$IMAGE_NAME"

echo "prelegal is running at http://localhost:8000"
