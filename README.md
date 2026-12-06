# DevCollab — AI Code Reviewer

DevCollab is an AI-powered code review tool that helps developers understand code, spot potential issues, and get practical improvement suggestions.

## Features
- AI-powered code review using Google Gemini
- Concise, beginner-friendly feedback
- React interface with language selector
- Copy code and review output
- Responsive dark UI

## Tech Stack
- Frontend: React, Vite, CSS
- Backend: Node.js, Express
- AI: Google Gemini API (`@google/genai`)

## Project Structure
`Backend/` contains the Express API and Gemini integration. `Frontend/` contains the React + Vite application.

## Run Locally

### Backend
```bash
cd Backend
npm install
```
Create `Backend/.env` using `.env.example` and set your Gemini key:
```env
GOOGLE_GEMINI_KEY=your_gemini_api_key_here
PORT=3000
```
Start:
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
Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

For deployment, set `VITE_API_URL` in the frontend hosting environment to the backend base URL (without a trailing slash).

## API
`POST /ai/get-review`

Request JSON:
```json
{ "code": "function add(a, b) { return a + b; }" }
```

## Security
Never commit a real `.env` file or API key. Configure `GOOGLE_GEMINI_KEY` as a secret environment variable on your backend hosting provider. Dependencies and build folders are excluded via `.gitignore`.

## Current limitation
The language selector is currently a frontend control; the backend review endpoint receives the code text only.
