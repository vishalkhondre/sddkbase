# RRDS — Regal Rexnord Design System

Enterprise design system documentation site (React + Vite + shadcn/ui). The canonical **[design_system.md](design_system.md)** is also rendered in the app at **`/docs/design-system`** (sidebar: **Resources → Specification (MD)**).

## Local development

```bash
npm install
npm run dev
```

Dev server runs at `http://localhost:8080` (see [vite.config.ts](vite.config.ts)).

## Docker (production static site)

Build and run with Docker on a VM or locally so your org can access one URL.

### Build image

```bash
docker build -t rrds-docs:latest .
```

### Run container

```bash
docker run -d -p 8080:80 --name rrds-docs --restart unless-stopped rrds-docs:latest
```

Open **http://&lt;host&gt;:8080/** (or map `80:80` for root port).

### Docker Compose

```bash
docker compose up -d --build
```

Default Compose mapping: **host port 8080 → container 80**.

### SPA routing

nginx is configured with `try_files … /index.html` so deep links (e.g. `/components/buttons`) work after refresh.

### Troubleshooting

If `docker build` fails at `npm ci` with lockfile errors, run **`npm install`** locally, commit the updated **`package-lock.json`**, then rebuild.

### Deploy checklist

- Point DNS (e.g. `rrds.company.internal`) at the VM.
- Restrict access with firewall / VPN if the site is internal-only.
- Terminate TLS (reverse proxy or load balancer) for HTTPS in production.
