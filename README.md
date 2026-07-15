# hub-site

Personal hub site for bauerwebdesigns.com. Built with [Astro](https://astro.build),
static output only — no server process required at runtime.

## Local development

```bash
npm install
npm run dev       # http://localhost:4321
```

## Build

```bash
npm run build      # outputs static files to ./dist
npm run preview    # serve the production build locally
```

## Project data

Projects live in [`src/data/projects.ts`](src/data/projects.ts), typed by
[`src/data/projects.types.ts`](src/data/projects.types.ts). Adding a project
that's a website or has a video/code-snippet demo is a single new object in
that array — no template changes needed. See the extensibility notes in
`projects.types.ts` for the one exception (a fully interactive in-browser
demo also needs an entry in `src/components/demos/registry.ts`).

## Docker

This repo includes a `Dockerfile` that builds the static site and serves it
with `nginx:alpine` on port 80.

```bash
docker build -t hub-site .
docker run -p 8080:80 hub-site
```

## Deploying into the existing server stack

This site is meant to run alongside the existing Docker Compose + Caddy +
Cloudflare Tunnel setup on the home server. This repo does **not** modify or
include those files — add the following to the existing parent
`docker-compose.yml` and `Caddyfile`.

This assumes the repo is checked out at `./projects/hub-site` relative to the
parent `docker-compose.yml`; adjust the `build:` path if it lives elsewhere.

**`docker-compose.yml`** — add under `services:`:

```yaml
hub-site:
  build: ./projects/hub-site
  image: hub-site:latest
  container_name: hub-site
  restart: unless-stopped
  networks: [backend]
```

If the parent compose file doesn't already declare `backend` as an external
network (it should, since Caddy and Postgres are already on it), add this at
the top level — without it, compose won't know `backend` is the pre-existing
shared network and this service won't land on it:

```yaml
networks:
  backend:
    external: true
```

**`Caddyfile`** — add a new site block:

```
bauerwebdesigns.com {
    reverse_proxy hub-site:80
}
```

Caddy resolves `hub-site` via Docker's embedded DNS on the shared network, and
handles TLS for the new domain automatically the same way it does for the
other sites — no extra cert config needed here.

No database or additional environment variables are required for this site;
it is fully static.
