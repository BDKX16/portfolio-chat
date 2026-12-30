#!/usr/bin/env bash
# Publica una versión del portfolio en este servidor. Lo corre GitHub Actions, y también sirve a mano:
#   bash publicar.sh <commit>    # una versión puntual
#   bash publicar.sh anterior    # la que estaba antes de la actual
#   bash publicar.sh viejo       # el sitio de antes de este sistema (contenedor portfolio-nextjs)
# El sitio que está andando no se toca hasta que la versión nueva bajó y respondió bien.
# Si al reemplazarlo algo falla, vuelve solo a lo que estaba andando.
set -euo pipefail
cd "$(dirname "$0")"

leer() { sed -n "s/^$1=//p" .env 2>/dev/null || true; }
guardar() { printf 'IMAGE_TAG=%s\nANTERIOR=%s\nWEB_PORT=%s\n' "$1" "$2" "$3" > .env; }
levantar() { docker compose up -d --wait --wait-timeout 60 --remove-orphans; }
andando() { [ "$(docker inspect -f '{{.State.Running}}' "$1" 2>/dev/null || true)" = true ]; }

imagen=${WEB_IMAGE:-ghcr.io/bdkx16/portfolio}
viejo=${WEB_VIEJO:-portfolio-nextjs}
nueva=${1:?Falta la versión: un commit, «anterior» o «viejo»}
actual=$(leer IMAGE_TAG)
previa=$(leer ANTERIOR)
puerto_actual=$(leer WEB_PORT)
puerto=${WEB_PORT:-${puerto_actual:-9008}}
unset WEB_PORT IMAGE_TAG # que mande siempre el .env

# El contenedor viejo usa el mismo puerto. Al frenarlo se le saca el reinicio automático, para que no
# pelee por el puerto cuando se reinicie el servidor; al volver a él, se le devuelve el que tenía.
frenar_viejo() {
  docker inspect -f '{{.HostConfig.RestartPolicy.Name}}' "$viejo" > .reinicio-viejo
  docker update --restart=no "$viejo" >/dev/null
  docker stop "$viejo" >/dev/null
}
arrancar_viejo() {
  local reinicio
  reinicio=$(cat .reinicio-viejo 2>/dev/null || true)
  docker start "$viejo" >/dev/null && docker update --restart="${reinicio:-unless-stopped}" "$viejo" >/dev/null
}

if [ "$nueva" = viejo ]; then
  docker inspect "$viejo" >/dev/null 2>&1 || { echo "No existe el contenedor $viejo. No se cambió nada."; exit 1; }
  if andando "$viejo"; then echo "$viejo ya está andando."; exit 0; fi
  if [ -n "$actual" ]; then docker compose down; fi
  if ! arrancar_viejo; then
    echo "$viejo no arrancó: vuelvo a ${actual:-nada}."
    docker stop "$viejo" >/dev/null 2>&1 || true
    if [ -n "$actual" ]; then levantar; fi
    exit 1
  fi
  echo "Volvió el sitio viejo ($viejo). El próximo push a main lo reemplaza de nuevo."
  exit 0
fi

if [ "$nueva" = anterior ]; then
  [ -n "$previa" ] || { echo "Todavía no hay una versión anterior. Para el sitio de antes: bash publicar.sh viejo"; exit 1; }
  nueva=$previa
fi

# El proxy manda las visitas al puerto del sitio viejo: si acá hay otro, se publicaría donde nadie mira
if andando "$viejo" && ! docker port "$viejo" | grep -q ":$puerto\$"; then
  echo "$viejo no usa el puerto $puerto. Cargá el puerto correcto en WEB_PORT. No se cambió nada."
  exit 1
fi

# 1. Bajar la imagen con el sitio actual andando
docker image inspect "$imagen:$nueva" >/dev/null 2>&1 || docker pull -q "$imagen:$nueva"

# 2. Probarla en un contenedor aparte, sin ocupar ningún puerto del servidor
prueba=portfolio-prueba
cedido=no
terminado=no
al_salir() {
  docker rm -f "$prueba" >/dev/null 2>&1 || true
  [ "$terminado" = no ] || return 0
  # Quedó a medias: volver a lo que estaba andando
  if [ "$cedido" = si ]; then
    echo "Falló el reemplazo: vuelvo al sitio viejo ($viejo)."
    docker compose down >/dev/null 2>&1 || true
    if [ -n "$actual" ]; then guardar "$actual" "$previa" "$puerto_actual"; else rm -f .env; fi
    arrancar_viejo
  elif [ "$cedido" = reemplazo ]; then
    if [ -n "$actual" ]; then
      echo "Falló el reemplazo: vuelvo a $actual."
      guardar "$actual" "$previa" "$puerto_actual"
      levantar
    else
      echo "Falló la primera publicación: saco lo que quedó a medias."
      docker compose down >/dev/null 2>&1 || true
      rm -f .env
    fi
  fi
}
trap al_salir EXIT
docker rm -f "$prueba" >/dev/null 2>&1 || true
docker run -d --name "$prueba" -e HOSTNAME=0.0.0.0 \
  --label com.centurylinklabs.watchtower.enable=false "$imagen:$nueva" >/dev/null
pagina=
for _ in $(seq 1 30); do
  pagina=$(docker exec "$prueba" wget -qO- http://127.0.0.1:3000/ 2>/dev/null || true)
  [ -z "$pagina" ] || break
  andando "$prueba" || break
  sleep 2
done
if [[ "$pagina" != *'id="projects"'* ]]; then
  docker logs --tail 40 "$prueba" || true
  echo "La versión $nueva no respondió bien. No se cambió nada."
  exit 1
fi
docker rm -f "$prueba" >/dev/null

# 3. Reemplazar
cedido=reemplazo
if andando "$viejo" && docker port "$viejo" | grep -q ":$puerto\$"; then
  cedido=si
  frenar_viejo
fi
if [ "$nueva" = "$actual" ]; then
  guardar "$nueva" "$previa" "$puerto"
else
  guardar "$nueva" "$actual" "$puerto"
fi
if ! levantar; then
  docker compose logs --tail 40 || true
  exit 1
fi
terminado=si
echo "Publicado $nueva en el puerto $puerto. Antes estaba: $([ "$cedido" = si ] && echo "$viejo" || echo "${actual:-nada}")."
