# AI Mystery Room

Casebook is an AI-powered detective investigation platform built with the MERN stack and Google Gemini. A user supplies a scenario, investigates a generated case, then submits a verdict to unlock its solution.

## Features

- React application with landing page, account screens, dashboard, mystery creation, investigation workspace, and final report.
- Express API with bcrypt password hashing, JWT authentication, owner-scoped case access, request validation, rate limits, and consistent error responses.
- Gemini structured mystery generation and reasoning evaluation, with Zod validation of generated cases.
- MongoDB models for users, mysteries, verdicts, and notes.
- Hidden culprit and solution stored in a private MongoDB field and omitted from all normal case and evidence responses. The result endpoint checks for a submitted verdict.
- A clearly labeled sample investigation available from the login/register pages. The sample lives only in browser storage and does not replace the Gemini-backed API.

## Requirements

- Node.js 20 or newer
- npm 10 or newer
- MongoDB local instance or MongoDB Atlas URI
- Google AI Studio Gemini API key for AI generation and reasoning evaluation

## Setup

1. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI`, `JWT_SECRET`, and `GEMINI_API_KEY`.
2. Optionally copy `frontend/.env.example` to `frontend/.env` to set `VITE_API_URL` (default `http://localhost:5000/api/v1`).
3. From the repository root, install and run:

   ```sh
   npm install
   npm run dev
   ```

The API runs on port 5000 and Vite on port 5173. The API health check is `http://localhost:5000/health`. Set `CLIENT_URL` to the frontend origin (or a comma-separated list of allowed origins).

For a UI walkthrough without MongoDB or a Gemini key, use **Explore a sample investigation** on the login screen. This creates a browser-only demo session and case data.

## API overview

All application endpoints use `/api/v1` and require a `Bearer <token>` except registration and login.

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/auth/register` | Create a user account |
| POST | `/auth/login` | Authenticate |
| GET | `/auth/me` | Current user |
| POST | `/auth/logout` | End client session |
| POST | `/mysteries/generate` | Generate and save a mystery |
| GET | `/mysteries` | List the user's mysteries |
| GET | `/mysteries/:id` | Get safe investigation data |
| DELETE | `/mysteries/:id` | Delete an owned case |
| GET | `/mysteries/:id/evidence` | List evidence |
| GET | `/mysteries/:id/evidence/:evidenceId` | Get one evidence item |
| GET/PUT | `/mysteries/:id/notes` | Read or save private notes |
| POST | `/mysteries/:id/verdict` | Submit one verdict and unlock its result |
| GET | `/mysteries/:id/result` | Read result after verdict submission |

## Project layout

```text
frontend/  React, Vite, page components, API clients, styles
backend/   Express API, MongoDB models, controllers, services, validators
spec.md    Master product specification
```

## Development notes

- Gemini calls run only in the backend. `.env` files must not be committed.
- The backend validates suspect count, unique IDs, culprit references, evidence references, and required clue structure before saving AI output.
- Authenticated mystery and evidence reads exclude the solution field. The verdict controller alone selects it for scoring; the result controller checks for the user's existing verdict before returning the report.
- `Murder Mystery` generation is constrained to fictional, non-graphic content by the prompt.

## Current scope

The initial implementation includes the core investigation flow, a text-based evidence experience, and a browser-storage sample case. AI image generation, CCTV video, collaboration, and leaderboards remain future extensions from the specification.
