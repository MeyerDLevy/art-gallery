# Roadmap

## Phase 1 — Infrastructure & "Hello World" Loop *(this commit)*

Goal: boilerplate runs locally and on Railway so "works on my machine" is never the bottleneck.

- **1.1 Repo & stack setup** — monorepo with `/frontend` (React + Vite + TS) and `/backend` (FastAPI). React app talks to a `/health` endpoint.
- **1.2 Railway deployment** — Dockerfiles for both services, deploys from `main`. Live frontend pings live backend.
- **1.3 UI shell** — workspace view with prompt input, "Generate" button, 2-minute countdown timer. Empty gallery view where generated art will live.

## Phase 2 — Mocked Core Loop

Goal: build state management and game flow without burning credits.

- **2.1 Timer & generation state** — when the 2-min countdown hits zero, lock the input. "Generate" returns a static placeholder image (or random Unsplash) after a 3-second delay.
- **2.2 Mock NPCs** — `POST /evaluate` endpoint that takes the prompt (later: image too). Hardcoded logic (e.g. prompt contains "dog" → NPC 1 buys for $50).
- **2.3 Results screen** — NPC dialogues appear, render purchase/pass decisions, update player bank.

## Phase 3 — Wiring up the brains

Goal: complete the vertical slice with real models.

- **3.1 Live image generation** — swap mock for a real image API (DALL-E 3, or Replicate/Fal Stable Diffusion).
- **3.2 LLM judges** — parallel calls to 3 vision-capable LLMs (GPT-4o, Claude 3.5 Sonnet, etc.). Each gets a different persona prompt ("eccentric billionaire minimalist", etc.) and returns a 1-sentence critique + buy/pass decision.

## Phase 4 — LangGraph & the real game

- **4.1 Agentic refactor** — replace parallel LLM calls with a LangGraph. NPCs become multi-node: a Critic node feeds a Buyer node that checks budget.
- **4.2 Dynamic preferences** — procedurally generate NPC tastes at round start. "Tonight's crowd wants cyberpunk." Player has to read the room.
- **4.3 Expansion** — multiple pieces per round, asking prices, supply/demand mini-game.

## Stretch ideas

- 3D statues (mesh-gen models like Meshy, TripoSR).
- AI video performance art (Sora, Runway, Veo).
- Multi-night campaign with reputation and recurring collectors.
- Crowd reactions overlaid in real time (chibi avatars walking the room).
