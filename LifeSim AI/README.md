# LifeSim AI

Predictive health simulation platform that projects 5-year disease risk based on lifestyle habits and family history. Educational only—non-clinical.

## Stack
- Frontend: React (Vite + TypeScript), Tailwind CSS, Framer Motion, Recharts, React Icons
- Backend: Node.js, Express, TypeScript, MongoDB (optional persistence)
- Styling: Glassmorphism, gradients, light/dark toggle

## Features
- Landing page with hero, how-it-works, and feature highlights
- Multi-step validated health input form with progress indicator and BMI auto-calc
- Risk engine returning current risk, 5-year projection, improved projection, and breakdown
- Dashboard with animated score gauge, line + pie charts, insights, and alternate future mode
- Mobile-responsive layout, smooth motion, and educational disclaimer

## Getting Started
1. Install dependencies at the repo root (uses npm workspaces):
   ```bash
   npm install
   ```
2. Backend env (optional persistence): create `backend/.env` with `MONGO_URI=mongodb+srv://...` and optionally `PORT=5000`.
3. Run backend:
   ```bash
   npm run dev:backend
   ```
4. Run frontend (in another terminal):
   ```bash
   npm run dev:frontend
   ```
5. Frontend expects `VITE_API_URL` (defaults to `http://localhost:5000/api`).

## Scripts
- `npm run dev:frontend` – start Vite dev server
- `npm run dev:backend` – start Express dev server
- `npm run build` – build frontend and backend
- `npm run lint` – lint both workspaces

## Disclaimer
LifeSim AI is an educational simulator, not a medical device or diagnostic tool. Consult a licensed clinician for medical advice.
