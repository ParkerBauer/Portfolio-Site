# hub-site

Personal hub site for bauerwebdesigns.com. Built with React + Vite (plain
JavaScript, client-side routing via react-router-dom), built to a static
`dist/` folder.

## Local development

```bash
npm install
npm run dev       # http://localhost:5173
```

## Build

```bash
npm run build      # outputs static files to ./dist
npm run preview    # serve the production build locally
```

## Project data

Projects live in [`src/data/projects.js`](src/data/projects.js). Adding a
project is a single new object in that array — no other files need to
change, unless it's a "demo" project with a fully interactive in-browser
demo, which also needs an entry in
[`src/components/demos/registry.js`](src/components/demos/registry.js).

Routing for `/projects/:slug` is handled by
[`src/pages/ProjectDetail.jsx`](src/pages/ProjectDetail.jsx) via
react-router-dom — it looks up the project by slug from that same data file.

## Deploying onto the home server

This site is served **directly by the existing Caddy container** via a
mounted directory — there's no separate container or `docker-compose`
service for it. This repo does not modify or include the server's compose
file or Caddyfile; the two changes below are made directly on the server, in
`~/server/`.

**1. Build the site** (either locally and copy the output over, or build
directly on the server after cloning this repo — either works since the
output is just static files):

```bash
npm install
npm run build
```

**2. Copy the build output into `~/server/site/`** on the server (the
directory Caddy will serve from):

```bash
rsync -av dist/ <user>@<server>:~/server/site/
```

**3. Mount that directory into the existing `caddy` service** in
`~/server/docker-compose.yml` — add the `./site` volume alongside the
Caddyfile it already mounts:

```yaml
caddy:
  volumes:
    - ./caddy/Caddyfile:/etc/caddy/Caddyfile
    - ./site:/srv/site:ro
    - caddy_data:/data
```

**4. Add a site block to `~/server/caddy/Caddyfile`.** Caddy sits behind a
Cloudflare Tunnel with no host ports of its own, and Cloudflare terminates
TLS — so this **must** use `http://`, not `https://` (a bare hostname
implies `https://` and causes a redirect loop):

```
http://bauerwebdesigns.com, http://www.bauerwebdesigns.com {
    root * /srv/site
    file_server
}
```

Keep the existing `test.bauerwebdesigns.com` block in place as a known-good
fallback until this one is confirmed working.

**5. Validate before applying**, then reload Caddy:

```bash
cd ~/server
docker compose config >/dev/null && echo OK
docker compose up -d
docker exec server-caddy-1 caddy reload --config /etc/caddy/Caddyfile
```

**6. Two manual steps outside this repo** (can't be done from the CLI):
   - Add a **Cloudflare Tunnel public hostname** for `bauerwebdesigns.com` →
     `HTTP` → `caddy:80`, in the Zero Trust dashboard (Networks → Tunnels →
     the tunnel → Public Hostnames). If the domain 404s or won't resolve
     after everything above is done, this is almost always the missing
     piece — check it before re-debugging Caddy.
   - Add an **Uptime Kuma monitor** for the new site (internal
     `http://caddy:80` check plus an external check via the public
     hostname, so a tunnel failure gets caught too).

No database or `.env` variables are needed for this site — it's fully
static.
