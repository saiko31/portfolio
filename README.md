# Portfolio Web (`portfolio-web`)

Static HTML/CSS portfolio hosted with Nginx inside Docker on Proxmox LXC `106` (`192.168.10.106:80`).
 (For more information, see the Homelab configuration repository: https://github.com/saiko31/homelab-configuration)

## Local Architecture
- `site/index.html` — Static portfolio page
- `nginx.conf` — Nginx configuration with gzip, security headers, and `/health` endpoint
- `Dockerfile` — Lightweight `nginx:1.27-alpine` container image
- `docker-compose.yml` — Service definition on port `80`
- `.github/workflows/deploy.yml` — GitHub Actions workflow to build & push to GHCR (`ghcr.io/<owner>/<repo>:latest`)
- `update.sh` — Local updater invoked every 2 minutes by `portfolio-web-updater.timer` when `PORTFOLIO_IMAGE` is set in `.env`
