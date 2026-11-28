# TripWeaver AI – Frontend

The React frontend for TripWeaver AI, an AI-powered travel planning application.

## Tech Stack

- React
- JavaScript
- Vite
- Tailwind CSS
- Axios
- React Router DOM

## Features

- User registration and login
- Protected routes and authentication
- Personal trip dashboard
- Create and edit trips
- View AI-generated itineraries
- Budget summaries
- Interactive trip maps
- Road distance and driving-time estimates
- Delete trips

## Getting Started

### Prerequisites

- Node.js
- npm
- TripWeaver backend running locally

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

The frontend will usually be available at:

http://localhost:5173

### Lint

```bash
npm run lint
```

### Production build

```bash
npm run build
```

## Backend Connection

The frontend communicates with the FastAPI backend through Axios.

During local development, Vite proxies `/api` requests to:

```text
http://127.0.0.1:8000
```

The backend API documentation is available at:

http://localhost:8000/docs

## Project Structure

```text
src/
├── api/           # API services and Axios configuration
├── assets/        # Images and static assets
├── components/    # Reusable UI components
├── context/       # Authentication context
├── pages/         # Application pages
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```