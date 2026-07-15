# hub-site

Personal hub site for bauerwebdesigns.com — bio, a project grid, and a
detail page per project. Built with React + Vite (plain JavaScript,
client-side routing via react-router-dom), built to a static `dist/`
folder and served by Caddy on a self-hosted home server.

## Local development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # outputs static files to ./dist
```

Project data lives in [`src/data/projects.js`](src/data/projects.js) —
adding a project is a single new object in that array.
