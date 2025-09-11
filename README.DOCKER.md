# Docker instructions (Windows PowerShell)

This project includes Docker configuration for local development and production builds.

Files added:

- `Dockerfile` - production multi-stage build (build with Node, serve with nginx)
- `Dockerfile.dev` - development container that runs `npm run dev` (Vite)
- `docker-compose.yml` - convenience compose file for dev and prod
- `docker/nginx.conf` - nginx config for single-page app routing
- `.dockerignore` - files excluded from Docker build context

Quick checklist

- [ ] Docker Desktop installed and running on Windows
- [ ] Node/npm installed locally for local dev (optional for containerized dev)

Common commands (PowerShell)

Build production image:
```powershell
docker build -t markdown-master:prod -f Dockerfile .
```

Run production container (exposes port 8080):
```powershell
docker run --rm -p 8080:80 markdown-master:prod
```

Use docker-compose for convenience

Dev (hot-reload) using the container:
```powershell
docker-compose up --build app-dev
```

Production preview (build and serve static files):
```powershell
docker-compose up --build app-prod
```

Stop containers:
```powershell
docker-compose down
```

Notes and troubleshooting

- If the build fails due to optional native modules (rollup/esbuild) remove `node_modules` and lockfiles, then re-run the build.
- If using WSL2, ensure Docker Desktop is configured to use WSL for better filesystem performance.
- If ports are already in use, change the host side mapping in `docker-compose.yml`.
