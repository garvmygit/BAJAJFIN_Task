# BFHL Full Stack Engineering Challenge

This repository contains a complete full stack implementation of the BFHL hierarchy challenge using Node.js, Express, React (Vite), and Tailwind CSS.

## Project Structure

```
backend/
frontend/
README.md
postman_collection.json
```

## Backend

The backend is built with Express and exposes a single POST endpoint:

- `POST /bfhl`

Request body:

```json
{
  "data": ["A->B", "A->C", "B->D"]
}
```

Response body includes:

- `hierarchies`
- `invalid_entries`
- `duplicate_edges`
- `summary`

### Run Backend

```bash
cd backend
npm install
npm run dev
```

The server starts on `http://localhost:5000` by default.

## Frontend

The frontend is a React app built with Vite and Tailwind CSS.

### Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the app at the displayed Vite URL, typically `http://localhost:5173`.

## Features

- Validates edge format `A->B`
- Detects invalid entries and duplicate edges
- Ignores multi-parent rules silently
- Builds multiple independent trees and disconnected forests
- Detects cycles via DFS and marks cyclic components
- Visualizes hierarchies in expandable cards
- Displays summary metrics and errors

## Tests

Backend tests are implemented with Jest and Supertest.

```bash
cd backend
npm test
```

## Postman Collection

A Postman collection is included at `postman_collection.json` for importing and testing the API.

## Environment Variables

- Backend: `backend/.env.example`
- Frontend: `frontend/.env.example`

Note about frontend deployment:

- `VITE_API_BASE` — Optional. Set this to your backend URL (for example `https://api.example.com`) to override the default `http://localhost:5000` used during local development. Place this value in `frontend/.env` in production environments so the frontend calls the correct API host.

Vercel deployment
-----------------

This repository is preconfigured for Vercel monorepo deployment:

- API functions live under the `api/` directory and reuse the backend services located in `backend/services/`.
- The frontend static build comes from `frontend/dist` produced by `npm run build`.

To deploy on Vercel, simply import the project into Vercel and it will run the configured builds. The runtime will expose the serverless endpoint at `/api/bfhl` and the frontend at the project root.

Note: Identity constants are intentionally kept in `backend/controllers/bfhlController.js`. The serverless API reads the same constants to ensure consistent responses.

## Sample Screenshots

- Input form with edge text area
- Hierarchy cards with expandable tree structure
- Summary card with invalid and duplicate entry details
- Responsive dark theme

> Replace these placeholders with actual screenshots after running the app.
