# TripWeaver AI – Intelligent Travel Planner

An AI-powered travel planning application that helps users create personalized trips, generate itineraries, estimate travel costs, and explore destinations.

TripWeaver combines Generative AI with real-world location and routing data to make travel planning easier and more practical.

## Features

- **User Authentication** – Register, log in, and securely access personal trips.
- **Trip Management** – Create, view, edit, and delete trips.
- **AI Itinerary Generation** – Generate day-wise travel itineraries based on destination, duration, budget, travellers, and preferences.
- **Budget Summary** – View estimated trip budget information.
- **Interactive Maps** – Explore itinerary locations on a map.
- **Road Distance Estimates** – Calculate road distances and estimated driving times between activities.
- **Itinerary Invalidation** – Regenerate the itinerary when relevant trip details change.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, Tailwind CSS |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Migrations | Alembic |
| AI | Google Gemini |
| Location & Routing | Geoapify |
| HTTP Client | Axios |
| Deployment / Containers | Docker |

## Architecture

```mermaid
flowchart TD
    A[React Frontend] -->|HTTP requests| B[FastAPI Backend]
    B --> C[(PostgreSQL)]
    B --> D[Google Gemini API]
    B --> E[Geoapify API]
    E --> F[Places and Routing Data]
```

## Project Structure

```text
trip_planner/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       └── pages/
│
├── test/
├── models.py
├── main.py
├── database.py
├── requirements.txt
├── docker-compose.yml
├── Dockerfile
├── alembic/
├── .env.example
└── README.md
```

## Getting Started

### Prerequisites

- Python
- Node.js and npm
- Docker Desktop
- Git

### 1. Clone the repository

```bash
git clone https://github.com/out-of-mind-7/ai_trip_planner.git
cd ai_trip_planner
```

### 2. Configure environment variables

Create your local environment file from the example:

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

Configure the required database credentials and API keys in `.env`.

Required environment variables:

- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `JWT_SECRET_KEY`
- `GEMINI_API_KEY`
- `GEOAPIFY_API_KEY`

Never commit your actual `.env` file or expose API keys publicly.

### 3. Start the backend

Make sure Docker Desktop is running.

```bash
docker compose up -d --build
```

Backend API:

http://localhost:8000

Interactive API documentation:

http://localhost:8000/docs

### 4. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend:

http://localhost:5173

## Running Tests

Run backend tests from the project root:

```bash
python -m pytest test/ -q
```

Run frontend linting:

```bash
cd frontend
npm run lint
```

Build the frontend:

```bash
npm run build
```

## API Documentation

TripWeaver uses FastAPI to expose REST API endpoints.

Once the backend is running, explore the interactive Swagger documentation:

http://localhost:8000/docs

## Future Improvements

Potential areas for further development:

- Weather-aware itinerary planning
- Public transport integration
- Saved travel preferences
- Natural-language trip creation
- More advanced itinerary optimization
- Automated itinerary evaluation

## Author

**Abhijith Santosh**

GitHub: [out-of-mind-7](https://github.com/out-of-mind-7)

---

Built as a full-stack project exploring Python backend development, Generative AI, API integration, and modern frontend development.