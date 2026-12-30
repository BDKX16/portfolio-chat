#!/usr/bin/env bash
# Levanta la imagen y mira que sirva la página completa. Lo usa GitHub Actions antes de publicar.
set -euo pipefail
c=$(docker run -d -e HOSTNAME=0.0.0.0 "$1")
trap 'docker rm -f "$c" >/dev/null' EXIT
pagina=
for _ in $(seq 1 30); do
  pagina=$(docker exec "$c" wget -qO- http://127.0.0.1:3000/ 2>/dev/null || true)
  [ -z "$pagina" ] || break
  sleep 1
done
[[ "$pagina" == *'id="projects"'* ]] || { docker logs --tail 40 "$c"; echo "La imagen no sirve la página"; exit 1; }
echo "La imagen responde bien"
