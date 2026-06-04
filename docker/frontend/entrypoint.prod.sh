#!/bin/bash
# Production frontend entrypoint (optional wrapper; Dockerfile.prod uses CMD directly).
set -euo pipefail
cd /app
exec node server.js
