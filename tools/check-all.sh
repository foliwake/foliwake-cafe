#!/bin/sh
# Runs every check of this site: the code, the tests, the pages, and then the links of the running site.
# FOLIWAKE names the command to use (default: foliwake), PORT a free port (default: 3000).
# LINKS=no leaves out what needs a running site, and with it Docker.
set -eu
foliwake=${FOLIWAKE:-foliwake}
port=${PORT:-3000}

follow_links() {
  "$foliwake" dev --port "$port" > /dev/null 2>&1 &
  server=$!
  for _ in $(seq 60); do
    curl -sf -o /dev/null "http://127.0.0.1:$port/" && break
    sleep 1
  done
  status=0
  node tools/crawl.mjs "http://127.0.0.1:$port" "$(node -p 'require("./package.json").pages')" || status=1
  kill "$server"
  wait "$server" || true
  return "$status"
}

npm run --silent check
npm test --silent
"$foliwake" page check
npm run --silent pictures
[ "${LINKS:-yes}" = no ] || follow_links
