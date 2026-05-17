#!/bin/bash
# ShowYourself.me — Localhost starter
# Usage: bash start.sh   (or: chmod +x start.sh && ./start.sh)

PORT=3000
DIR="$(cd "$(dirname "$0")/site" && pwd)"

echo ""
echo "  ShowYourself.me"
echo "  ──────────────────────────────"
echo "  http://localhost:$PORT"
echo "  Strg+C zum Beenden"
echo ""

cd "$DIR"
python3 -m http.server $PORT
