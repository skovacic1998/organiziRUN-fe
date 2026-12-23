# Production deploy

The production hostname is `organizirun.skovacic.dev`. Caddy already runs in the separate
`/home/gymmi/gymmi` Docker project and exposes ports 80 and 443. Do not publish host ports
from this frontend container.

## Frontend

On the server, clone this repository into `/home/gymmi/organizirun-fe` and create the runtime
build environment file:

```bash
cd /home/gymmi/organizirun-fe
cp .env.production.example .env.production
```

Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` only when GA4 is ready. `API_ORIGIN` is deliberately not
set in production: Caddy routes `/api/*` to Spring Boot on the same origin.

Build and start the frontend:

```bash
docker compose --env-file .env.production -f compose.production.yaml up -d --build
```

## Backend contract

The backend compose project must create a service resolvable as `organizirun-backend`, expose
port `8080` only inside Docker, and join the existing external `edge` network. It must not bind
`8080` to the host.

## Caddy

Append the contents of `deploy/Caddyfile.organizirun` to `/home/gymmi/gymmi/Caddyfile`, then
validate and reload without restarting existing applications:

```bash
docker exec gymmi-caddy-1 caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
docker exec gymmi-caddy-1 caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile
```

## Verification

```bash
curl -I https://organizirun.skovacic.dev
curl -I https://organizirun.skovacic.dev/api/actuator/health
docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Networks}}'
```

After HTTPS works with the Cloudflare record in DNS-only mode, enable Cloudflare proxy and use
SSL/TLS mode `Full (strict)`.
