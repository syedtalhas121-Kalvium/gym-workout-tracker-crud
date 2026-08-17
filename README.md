# Gym Workout Set Tracker

## What It Is
A full-stack web application to log and track daily gym workout sets — recording exercises, weights, reps, and dates with complete CRUD functionality.

## The Problem It Solves
I kept forgetting what weight I lifted last session for each exercise and always had to guess or waste time searching my phone notes. This app records every set in a persistent database so I always know exactly where to start my next workout.

## What I Intentionally Excluded
- **User Authentication:** Adding login and multi-user management would require session cookies or JWT tokens, significantly increasing architecture complexity for an MVP that is primarily used by a single person.

## Tech Stack
- **Backend:** Node.js, Express, better-sqlite3, CORS, dotenv
- **Frontend:** Vanilla HTML5, Tailwind CSS, JavaScript (Fetch API)
- **Database:** SQLite (file-based persistent storage)
- **Deployment:** Render (Backend) & Netlify / GitHub Pages (Frontend)

## Live URLs
- **Live Frontend URL:** `https://your-netlify-site.netlify.app` *(Update after deployment)*
- **Live Backend URL:** `https://your-render-service.onrender.com` *(Update after deployment)*

## API Endpoints
- `GET /health` — Health check endpoint
- `GET /sets` — Fetch all workout sets
- `POST /sets` — Create a new workout set
- `PUT /sets/:id` — Update an existing workout set
- `DELETE /sets/:id` — Delete a workout set

## Local Development Setup
1. Clone the repository and navigate to `backend/`:
   ```bash
   cd backend
   npm install
   ```
2. Create a `.env` file with `PORT=3000`.
3. Start the server:
   ```bash
   npm start
   ```
4. Open `frontend/index.html` in your browser or serve it locally.

