# Netflix landing clone (full-stack)

Frontend: Create React App  
Backend: Express + MongoDB (Mongoose) + JWT auth

## Prerequisites

- Node.js + npm
- MongoDB running locally **or** a MongoDB Atlas connection string

## Setup

Install dependencies:

```bash
npm install
npm --prefix server install
```

Create your server env file:

- Copy `server/.env.example` to `server/.env`
- Set `MONGODB_URI` and `JWT_SECRET`

## Run (dev)

Start **both** frontend and backend:

```bash
npm run dev
```

- Frontend: `http://localhost:3000`
- API: `http://localhost:5000` (health: `/api/health`)

## Routes

- `/`: landing page
- `/login`: log in
- `/signup`: sign up

## API endpoints

- `POST /api/auth/signup` `{ name, email, password }`
- `POST /api/auth/login` `{ email, password }`
- `GET /api/auth/me` (requires `Authorization: Bearer <token>`)
