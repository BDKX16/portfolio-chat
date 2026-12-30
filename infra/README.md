# Publicar el portfolio en el homelab

Mismo método que De Montaña y el panel de Confi. Con cada push a `main`, GitHub Actions arma la imagen, la prueba, la
sube a GHCR (`ghcr.io/bdkx16/portfolio`), entra a la tailnet y corre `publicar.sh` en el servidor por SSH.

`publicar.sh` baja la imagen nueva y la prueba en un contenedor aparte, con el sitio actual andando. Recién si responde
bien lo reemplaza (un corte de segundos), y si el reemplazo falla vuelve solo a lo que estaba.

El sitio sigue en el puerto **9008**, el que ya usa en el servidor (el `docker-compose.yml` del repo dice 3007, pero ahí
está cambiado). La primera publicación frena el contenedor viejo (`portfolio-nextjs`) y ocupa su
lugar. No lo borra: queda apagado y sin reinicio automático.

## Preparar todo (una sola vez, antes de mergear)

### 1. Clave de SSH para el deploy

En el servidor, con el usuario que va a publicar:

```bash
ssh-keygen -t ed25519 -N "" -C portfolio-deploy -f ~/.ssh/portfolio_deploy
cat ~/.ssh/portfolio_deploy.pub >> ~/.ssh/authorized_keys
cat ~/.ssh/portfolio_deploy
```

Lo último que imprime es la clave privada: va entera en el secreto `SERVER_SSH_KEY`, con las líneas `BEGIN` y `END`.
Después de pegarla, borrala del servidor: `rm ~/.ssh/portfolio_deploy`.

### 2. Secretos del repo

En GitHub: *Settings → Secrets and variables → Actions → Secrets*. Los seis son obligatorios.

| Secreto | Qué lleva |
|---|---|
| `SERVER_HOST` | el mismo que en el panel de Confi |
| `SERVER_PORT` | el puerto de SSH, el mismo que en el panel de Confi |
| `SERVER_USERNAME` | el usuario del servidor |
| `SERVER_SSH_KEY` | la clave privada del paso 1 |
| `TS_OAUTH_CLIENT_ID`, `TS_OAUTH_SECRET` | cliente OAuth de Tailscale con permiso `auth_keys` y tag `tag:ci`; sirve el que ya usás si lo guardaste, y si no, se crea otro igual |

Opcionales, en la pestaña *Variables*: `WEB_PORT` (por defecto 9008) y `DEPLOY_DIR` (por defecto
`docker/proyectos/portfolio-web`, dentro de la carpeta del usuario). `DEPLOY_DIR` no puede ser la carpeta donde está
clonado este repo, porque ahí ya hay otro `docker-compose.yml`.

### 3. Probar la conexión

En el PR, el trabajo `conexion` entra al servidor y mira que esté todo listo, sin cambiar nada: Docker, la carpeta, el
puerto y el proxy. Antes de cargar los secretos falla y dice cuáles faltan. Después de cargarlos, abrilo y tocá
*Re-run jobs*.

### 4. Mirar el destino en Nginx Proxy Manager o en el túnel

Tiene que apuntar a la IP del servidor y el `9008`. Si apunta a `portfolio-nextjs` por nombre, cambialo, porque ese
contenedor se apaga.

### 5. Publicar

Mergeá el PR. Si falta un secreto, se corta antes de tocar el servidor y el error dice cuál. Cargalo y reintentá con
*Actions → Publicar el portfolio → Run workflow*, en `main` y con el campo vacío.

Desde ahí no hace falta reconstruir a mano. Si igual corrés `docker compose up` en el clon viejo, va a chocar con el
puerto 9008.

## Volver atrás

En el servidor:

```bash
cd ~/docker/proyectos/portfolio-web
bash publicar.sh anterior   # la versión que estaba antes
bash publicar.sh viejo      # el contenedor de antes de este sistema
```

O desde GitHub, en *Run workflow*, escribiendo `anterior`, `viejo` o el commit completo de una versión ya publicada.

Mientras quieras poder volver al viejo, no corras `docker system prune` ni `docker container prune`: borran los
contenedores apagados.

## Este repo es público

- **Registros:** los de cada publicación los puede leer cualquiera. El script no imprime direcciones ni la lista de
  contenedores; si lo cambiás, mantené eso.
- **Runner propio:** no conectes uno. Un pull request ajeno podría ejecutar código en tu servidor.
- **Pull requests:** los de afuera solo arman y prueban la imagen, sin secretos. No cambies `pull_request` por `pull_request_target`.
- **Imagen:** no lleva claves. Si volvés a prender el chat, `NEXT_PUBLIC_N8N_WEBHOOK` queda a la vista de cualquiera que
  abra el sitio, porque todo lo que empieza con `NEXT_PUBLIC_` viaja al navegador. Además hay que pasarla al armar la
  imagen, y hoy el `Dockerfile` no la recibe.
