#!/usr/bin/env bash
set -eu -o pipefail
cd "$(dirname "$0")/.."
umask 077
mkdir -p .data/logs
log=$(mktemp ".data/logs/install-$(date -u +%Y%m%dT%H%M%SZ)-XXXXXX.log")
echo "Install log: $PWD/$log"
(
  set -E
  stage=preflight
  trap 'echo "FAILED: $stage (exit $?)" >&2' ERR
  node --version
  npm --version
  stage=dependencies
  npm ci --include=dev --include=optional --foreground-scripts --no-audit --no-fund
  export NODE_ENV=production
  stage=configuration
  node --input-type=module -e '
    import dotenv from "dotenv";
    for (const path of [".env.local", ".env"]) dotenv.config({ path, quiet: true });
    if (!/^postgres(ql)?:\/\//.test(process.env.DATABASE_URL || "")) throw Error("Set DATABASE_URL to a PostgreSQL URL");
    if ((process.env.SESSION_SECRET || "").length < 32) throw Error("SESSION_SECRET needs at least 32 characters");
    if (Buffer.from(process.env.HEALTH_DATA_KEY || "", "base64").length !== 32) throw Error("HEALTH_DATA_KEY must encode 32 bytes");
  '
  stage=build
  npm run build
  stage=migrations
  npm run db:migration
  echo "Install complete. Start or restart the service."
) 2>&1 | tee -a "$log"
