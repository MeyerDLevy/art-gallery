# Art Gallery Game

A browser game where you run an art gallery. You have a short window to generate pieces of art (image-gen now, eventually 3D meshes and AI video performance art), then NPCs powered by LLMs walk in on showing night and decide whether to buy. The goal is to read the crowd and price your work to sell.

This repo is the Phase 1 scaffold: a working monorepo (React + Vite frontend, FastAPI backend) that boots locally and deploys to Railway. Phase 2 (mocked NPCs), Phase 3 (real image-gen + vision-model judges), and Phase 4 (LangGraph agentic NPCs) build on top of these bones.

## Layout

```
.
├── frontend/          # React + Vite + TypeScript
│   ├── src/
│   │   ├── App.tsx
│   │   ├── api.ts
│   │   ├── components/
│   │   │   ├── Workspace.tsx   # prompt input + Generate button
│   │   │   ├── Timer.tsx       # 2-minute countdown
│   │   │   └── Gallery.tsx     # generated pieces sit here
│   │   └── types.ts
│   ├── Dockerfile
│   └── nginx.conf
├── backend/           # FastAPI
│   └── app/
│       ├── main.py
│       ├── config.py
│       └── routes/
│           ├── health.py       # GET /health
│           └── generate.py     # POST /generate (mocked placeholder)
├── docker-compose.yml          # local dev
├── railway.json                # Railway deployment
└── README.md
```

## Local development

You need Node 20+, Python 3.11+, and (optionally) Docker.

### Option A — run each service directly

Backend:
```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -e .
uvicorn app.main:app --reload --port 8000
```

Frontend:
```bash
cd frontend
npm install
npm run dev
```

Visit http://localhost:5173. The Vite dev server proxies `/api/*` to the backend on port 8000 (see `frontend/vite.config.ts`), so no CORS gymnastics during local dev.

### Option B — Docker Compose

```bash
docker compose up --build
```

Frontend on http://localhost:5173, backend on http://localhost:8000.

## Deploying to Railway

The repo deploys as two Railway services from a single repo:

1. **backend** — root directory `backend/`, Dockerfile build. Exposes the API.
2. **frontend** — root directory `frontend/`, Dockerfile build. Serves the static React bundle via nginx and proxies `/api/*` to the backend service.

Setup steps:

1. Create a Railway project and connect this repo.
2. Add two services from the same repo. For each, in **Settings → Source**, set the **Root Directory** to `backend` and `frontend` respectively. Railway will pick up each service's `Dockerfile`.
3. On the **frontend** service, set an env var `BACKEND_URL` to the internal URL of the backend service (Railway gives you something like `${{backend.RAILWAY_PRIVATE_DOMAIN}}`). The nginx config uses this to proxy `/api/*`.
4. On the **backend** service, set `FRONTEND_ORIGIN` to the public URL of the frontend service so CORS allows it.
5. Both services should be set to deploy from `main`.

The `railway.json` at the repo root is just a hint; per-service root directory is what Railway actually uses.

## API contract (current)

| Method | Path           | Body                              | Returns                                                                |
|-------:|----------------|-----------------------------------|------------------------------------------------------------------------|
| GET    | `/health`      | —                                 | `{ "status": "ok" }`                                                   |
| POST   | `/generate`    | `{ "prompt": string }`            | `{ "id": string, "prompt": string, "image_url": string, "created_at": string }` — currently returns a placeholder image. Phase 3 swaps in real image-gen. |

## Roadmap

See the full milestone breakdown in [`ROADMAP.md`](./ROADMAP.md). This commit covers Phase 1 (Milestones 1.1–1.3).

## Phase 1 status

- [x] Monorepo skeleton
- [x] Frontend ↔ backend handshake (`/health` ping on app load)
- [x] Railway-ready Dockerfiles for both services
- [x] UI shell: prompt input + Generate button + 2-minute timer + gallery view
- [ ] Phase 2: real timer-locked generation flow + mocked NPC evaluations
