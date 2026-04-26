# Prelegal Project

## Overview

This is a SaaS product to allow users to draft legal agreements based on templates in the templates directory.
The user can carry out AI chat in order to establish what document they want and how to fill in the fields.
The available documents are covered in the catalog.json file in the project root, included here:

@catalog.json

The current implementation has user authentication (sign-up/sign-in), a Mutual NDA creator, and AI chat for the NDA. Multi-document support and document persistence are not yet implemented.

## Development process

When instructed to build a feature:

1. Use your Atlassian tools to read the feature instructions from Jira
2. Develop the feature - do not skip any step from the feature-dev 7 step process
3. Thoroughly test the feature with unit tests and integration tests and fix any issues
4. Submit a PR using your github tools

## AI design

When writing code to make calls to LLMs, use your Cerebras skill to use LiteLLM via OpenRouter to the `openrouter/openai/gpt-oss-120b` model with Cerebras as the inference provider. You should use Structured Outputs so that you can interpret the results and populate fields in the legal document.

There is an OPENROUTER_API_KEY in the .env file in the project root.

## Technical design

The entire project should be packaged into a Docker container.  
The backend should be in backend/ and be a uv project, using FastAPI.  
The frontend should be in frontend/  
The database should use SQLite and be created from scratch each time the Docker container is brought up, with a users table for sign up and sign in.  
The frontend is statically built (`output: 'export'`) and served by FastAPI from the `/static` directory.  
There should be scripts in scripts/ for:

```bash
# Mac
scripts/start-mac.sh    # Start
scripts/stop-mac.sh     # Stop

# Linux
scripts/start-linux.sh
scripts/stop-linux.sh

# Windows
scripts/start-windows.ps1
scripts/stop-windows.ps1
```

Backend available at http://localhost:8000

## Color Scheme

- Accent Yellow: `#ecad0a`
- Blue Primary: `#209dd7`
- Purple Secondary: `#753991` (submit buttons)
- Dark Navy: `#032147` (headings)
- Gray Text: `#888888`

## Implementation Status

### PL-3 — Mutual NDA Creator (complete)
Static Next.js frontend with a form-fill UI and live document preview for the Mutual NDA. Browser print-to-PDF download. No backend, no auth.

### PL-4 — V1 Foundation (complete)
- **Backend**: FastAPI uv project (`backend/`), SQLite DB (ephemeral, recreated on each container start), JWT auth via `POST /api/auth/sign-up` and `POST /api/auth/sign-in`
- **Frontend**: Static export (`output: 'export'`), sign-in and sign-up pages, `AuthGuard` protecting the NDA creator, `lib/auth.ts` + `lib/api.ts` helpers
- **Docker**: Single multi-stage `Dockerfile` (Node 20 build → Python 3.12 runtime), FastAPI serves both API and static frontend on port 8000
- **Scripts**: `scripts/start-mac.sh`, `stop-mac.sh`, `start-linux.sh`, `stop-linux.sh`, `start-windows.ps1`, `stop-windows.ps1`

### PL-5 — AI Chat for Mutual NDA (complete, PR #4)

- **Backend**: `POST /api/chat` (async, JWT-protected), LiteLLM → OpenRouter → Cerebras (`openrouter/openai/gpt-oss-120b`), structured outputs via `ChatResponse` Pydantic schema; `backend/app/chat/router.py`, `backend/app/core/deps.py` (reusable `get_current_user`), new schemas `NDAFields`/`ChatMessage`/`ChatRequest`/`ChatResponse`, `litellm` added to dependencies
- **Frontend**: `ChatPanel.tsx` (AI chat UI, auto-greeting on mount, full conversation history per request), `DocumentPreview.tsx` (extracted component), `NdaCreator.tsx` refactored as orchestrator with chat-primary left panel and collapsible form for manual edits; `lib/api.ts` extended with `sendChatMessage`

Multi-document support and document persistence are not yet implemented.
