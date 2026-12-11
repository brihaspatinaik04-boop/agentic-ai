# AI Research Assistant

A full-stack research assistant built with FastAPI and React. Submit a topic and watch a three-step agent pipeline (Researcher, Analyst, and Writer) run in real time over Server-Sent Events (SSE). The final report is rendered as Markdown.

The app runs in demo mode without an API key. Set an OpenRouter key to generate responses with a live model.

## Features

- Real-time agent status updates over SSE
- Markdown research report output
- Demo mode that works without external API credentials
- Optional OpenRouter integration
- Configurable backend URL and CORS origins

## Project layout

```text
backend/
  main.py              FastAPI app and agent pipeline
  requirements.txt     Python dependencies
  .env.example         Backend environment template
frontend/
  src/                 React application and components
  package.json         Frontend scripts and dependencies
  vite.config.js       Vite configuration
```

## Run locally

Requirements: Python 3.10+ and Node.js 20.19+ or 22.12+.

### Backend

```bash
cd backend
python -m venv .venv
# macOS/Linux:
source .venv/bin/activate
# Windows PowerShell:
# .venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Optionally copy `.env.example` to `.env` in the `backend` directory and add your OpenRouter key. Without it, the app uses demo responses.

```bash
uvicorn main:app --reload --port 8000
```

The backend health endpoint is available at `http://localhost:8000/health`.

### Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. By default, the frontend connects to `http://localhost:8000`. To use a different backend URL, set `VITE_API_URL` in `frontend/.env.local` (for example, `VITE_API_URL=https://your-api.example.com`).

## Environment variables

| Variable | Used by | Purpose | Default |
| --- | --- | --- | --- |
| `OPENROUTER_API_KEY` | Backend | Enables live model responses | Demo mode when unset |
| `ALLOWED_ORIGINS` | Backend | Comma-separated allowed browser origins | Local Vite origins |
| `VITE_API_URL` | Frontend | Backend base URL, without a trailing slash | `http://localhost:8000` |

Keep real credentials in local environment files or deployment settings. Do not commit them.

## Deployment

### Single-service (Docker / Render Blueprint)

This repository includes a multi-stage `Dockerfile` and `render.yaml` Blueprint that build the React frontend and serve it directly from FastAPI on a single service:

- **Render Blueprint:** Deploy directly from the repository root using `render.yaml`, or create a **Docker** Web Service with `OPENROUTER_API_KEY` (optional; demo mode runs when unset) and health check path `/health`.
- **Docker locally:**

```bash
docker build -t agentic-ai .
docker run -p 8000:8000 -e OPENROUTER_API_KEY=your_key agentic-ai
```

### Separate frontend & backend services

The frontend and backend can also be deployed as separate services:

- **Backend (Python):** Build with `pip install -r requirements.txt` (from root or `backend/`) and run `uvicorn main:app --host 0.0.0.0 --port $PORT`. Configure `ALLOWED_ORIGINS` to the deployed frontend origin and `OPENROUTER_API_KEY` if live model responses are needed.
- **Frontend (Static Site):** From `frontend`, build with `npm ci && npm run build` and publish `dist`. Configure `VITE_API_URL` to the deployed backend URL (without a trailing slash).
