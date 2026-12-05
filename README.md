# Portfolio Web Repository

Live site: [asanagus.me](https://asanagus.me)

Static HTML/CSS portfolio hosted with Nginx inside Docker on Proxmox LXC `106` (`192.168.10.106:80`).  
For infrastructure setup details, see the [Homelab configuration repository](https://github.com/saiko31/homelab-configuration).

## CI/CD & Automated Deployment

```text
[Push / PR to main]
        │
        ▼
[GitHub Actions: deploy.yml]
  ├── Verify site/index.html exists and is non-empty
  ├── Multi-arch Docker Buildx (linux/amd64, linux/arm64) + GHA cache
  └── Push to GHCR (skipped on PRs): :web-latest & :sha-<commit>
        │
        ▼
[Proxmox LXC 106 — portfolio-web-updater.timer (every 2m)]
  ├── update.sh pulls image if PORTFOLIO_IMAGE is remote
  ├── Compares local vs. pulled image ID
  └── Recreates container (docker compose up -d --no-build) & prunes old images
```

1. **Validation & Build (`.github/workflows/deploy.yml`):** Triggered on `push` to `main`, `pull_request` to `main`, and manual `workflow_dispatch`. Pull requests validate `site/index.html` and the multi-platform Docker build without pushing to the registry.
2. **Registry Publishing (GHCR):** Merges/pushes to `main` publish multi-architecture images (`linux/amd64`, `linux/arm64`) to GitHub Container Registry tagged as `web-latest` and `sha-<commit>`.
3. **Pull-Based CD (`update.sh`):** A systemd timer (`portfolio-web-updater.timer`) on LXC `106` invokes `update.sh` every 2 minutes. When `PORTFOLIO_IMAGE` in `.env` points to GHCR (see `.env.example`), it checks for a new image ID, applies zero-build container recreation via Docker Compose, and cleans up dangling images.
4. **Health Verification:** Nginx exposes `GET /health` (`200 OK`), checked every 30s by the container `HEALTHCHECK` in `Dockerfile` and `docker-compose.yml`.

## Local Architecture
- `site/index.html` — Static portfolio page
- `nginx.conf` — Nginx configuration with gzip, security headers, static asset caching, and `/health` endpoint
- `Dockerfile` — Lightweight `nginx:1.27-alpine` container image
- `docker-compose.yml` — Service definition on port `80` with healthcheck and read-only `./live` volume mount
- `.env.example` — Template for `HTTP_PORT`, `PORTFOLIO_IMAGE`, and optional Jellyfin sync variables (`JELLYFIN_URL`, `JELLYFIN_API_KEY`, `JELLYFIN_USER`)
- `.github/workflows/deploy.yml` — GitHub Actions workflow to build & push multi-arch images to GHCR (`ghcr.io/<owner>/<repo>:web-latest`)
- `update.sh` — Pull-based updater invoked every 2 minutes by `portfolio-web-updater.timer` when `PORTFOLIO_IMAGE` is set to a remote image in `.env` (also triggers `jellyfin-sync.py` when configured)
- `jellyfin-sync.py` — Zero-dependency Python script that polls Jellyfin internally and writes sanitized playback status (`live/jellyfin.json` + `live/poster.jpg`) without exposing API tokens to browsers
