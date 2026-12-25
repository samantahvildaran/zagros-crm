#!/bin/bash
# Prefer: node scripts/pm2-deploy.cjs
# Kept as a thin wrapper for convenience.
cd "$(dirname "$0")/.." || exit 1
exec node scripts/pm2-deploy.cjs
