# JLPT Kanji Wordle Game

A Wordle-style game to help learners study and practice JLPT Kanji. This project consists of a Next.js frontend and a Go backend, utilizing PostgreSQL, Redis, and integrating with Google OAuth and the Gemini API.

## Project Structure

- `/frontend` - Next.js React application.
- `/backend` - Go REST API server.
- `/stitch_jlpt_kanji_wordle` - MongoDB Stitch application (if applicable).

## Prerequisites

- [Docker](https://www.docker.com/) and Docker Compose
- [Node.js](https://nodejs.org/) & npm (for local frontend development)
- [Go](https://golang.org/) (for local backend development)
- PostgreSQL
- Redis

## Environment Variables

The application requires environment variables to function properly. 

1. Copy `.env.example` to `.env` in the root directory:
   ```bash
   cp .env.example .env
   ```
2. Fill in the required variables in `.env`:
   - Database credentials (PostgreSQL, Redis)
   - Google OAuth credentials (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`)
   - Gemini API Key (`GEMINI_API_KEY`)
   - JWT Secret (`JWT_SECRET`)
   - Admin credentials (`ADMIN_USERNAME`, `ADMIN_PASSWORD`)

## Running the Application

### Using Docker Compose (Recommended for full stack)

You can run the entire application stack using Docker Compose:

```bash
docker-compose up --build
```

- The frontend will be available at: `http://localhost:3000`
- The backend API will be available at: `http://localhost:8080`

### Running Locally (For Development)

If you prefer to run the services directly on your host machine for faster debugging:

**1. Start Database Services:**
Ensure you have PostgreSQL and Redis running locally or via Docker. Update your `.env` (or `.env.local` for Next.js) accordingly.

**2. Start Backend (Go):**
```bash
cd backend
go mod download
go run main.go
```

**3. Start Frontend (Next.js):**
```bash
cd frontend
npm install
npm run dev
```

## Features

- **Kanji Wordle Gameplay:** Guess the Kanji based on clues.
- **JLPT Levels:** Support for different JLPT levels.
- **Authentication:** Google OAuth login.
- **AI Integration:** Powered by the Gemini API.
- **Admin Dashboard:** Manage users, words, and game settings.

## License

This project is licensed under the MIT License.
# daily-jlpt-kanji-wordle
# daily-jlpt-kanji-wordle
# daily-jlpt-kanji-wordle
