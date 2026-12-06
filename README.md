# DevCollab — AI Code Reviewer

DevCollab is an AI-powered code review tool that helps developers understand code, spot potential issues, and get practical improvement suggestions.

## Features
- AI-powered code review with Google Gemini
- Beginner-friendly review feedback
- React + Vite interface
- Copy code and review output
- Single deployment URL for frontend and API

## Tech Stack
- Frontend: React, Vite, CSS
- Backend: Node.js, Express
- AI: Google Gemini API using `@google/genai`

## Project Structure
- `Frontend/` — React + Vite application
- `Backend/` — Express API and Gemini integration
- `render.yaml` — one-service Render deployment blueprint

## Run Locally

### Backend
```bash
cd Backend
npm install
```

Create `Backend/.env` with:
```env
GOOGLE_GEMINI_KEY=your_gemini_api_key_here
PORT=3000
```

Start the backend:
```bash
npm start
```

### Frontend
In another terminal:
```bash
cd Frontend
npm install
npm run dev
```

For local development, configure `VITE_API_URL=http://localhost:3000` in `Frontend/.env.local`.

## Deploy

Use the **Deploy to Render** link below. Render creates one Node.js web service that builds the Vite frontend and serves it from Express, so the app and API share one public URL.

Render Blueprint configuration:
- Build: `npm install --prefix Backend && npm install --prefix Frontend && npm run build --prefix Frontend`
- Start: `npm start --prefix Backend`
- Secret: `GOOGLE_GEMINI_KEY` (enter it in Render; do not commit it)

After Render finishes deploying, open the `onrender.com` URL shown in the Render dashboard.

## API
`POST /ai/get-review`

Request body:
```json
{ "code": "function add(a, b) { return a + b; }" }
```

Health check: `GET /health`

## Security
Never commit a real `.env` file, Gemini API key, `node_modules`, or build output. The repository uses `.gitignore` to exclude local environment files and generated dependencies.

## Current limitation
The language selector is currently a frontend control; the review API currently receives code text only.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/Sparshgupta108/DevCollab)
