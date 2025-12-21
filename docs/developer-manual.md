# 🛠️ Developer Manual

This Developer Manual provides the technical details needed to install, run, and maintain the BallKnowledge application.

It is written for future developers who have general web development experience but may not be familiar with the system’s internal architecture. The documentation covers setup requirements, environment configuration, backend API endpoints, known limitations, and planned future improvements.

## Prerequisites

Before installing or running the BallKnowledge application, ensure you have the following tools and accounts set up:

- **Node.js** – required to run both the frontend and backend servers  
- **npm** – used for managing project dependencies  
- **Supabase account and project** – used for data storage and caching  
- **NBA Stats API key** (api-sports.io) – required to access NBA data  
- **Vercel account** – used for frontend deployment  
- **Render or Railway account** – used for backend deployment

## Installation

Follow the steps below to install and set up the BallKnowledge application locally.

### 1. Obtain an API Key

Sign up for a free NBA Stats API key from api-sports.io:

https://dashboard.api-football.com/register

### 2. Clone the Repository

```bash
git clone https://github.com/<your-username>/BallKnowledge
cd BallKnowledge
```

### 3. Install Dependencies

Install the required npm packages for both the backend and frontend.

```bash
cd backend
npm install
npm start
```

## Environment Variables

The application requires environment variables for both the backend and frontend to function correctly.

### Backend Environment Variables

Create a `.env` file inside the `backend` directory with the following values:

```ini
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_service_key
NBA_API_KEY=your_api_sports_key
PORT=3001
```

### Frontend Environment Variables

Create a `.env` file inside the `frontend` directory with the following value:

```ini
VITE_API_URL=http://localhost:3001
```

## Running the Application

After completing the installation and environment setup, follow the steps below to run the BallKnowledge application locally.

### Start the Backend Server
```bash
cd backend
npm start
```
The backend server will run on:
http://localhost:3001

### Start the Frontend Server
```bash
cd frontend
npm run dev
```
The frontend server will run on:
http://localhost:3000


The frontend fetches data from the backend’s API to display NBA statistics and visualizations.

## Backend API Endpoints

The backend exposes several REST API endpoints that allow the frontend to retrieve NBA data, player statistics, and team information.

### Games

**GET** `/api/games/date/:date`

Returns all NBA games for a specified date, including team matchups, scores, and game status.

### Player Information

**GET** `/api/statistics/player/:playerId`

Returns player profile information.

### Standings

**GET** `/api/standings/:league/:season`

Returns current NBA standings grouped by conference.
Standings is currently not available for free version of api account.

## Known Bugs and Limitations

- Some API endpoints may return empty data depending on API-Sports plan limitations
- Player lookup requires the user to know the numeric Player ID
- Supabase rows may require manual refresh depending on your caching rules
- No mobile layout support yet

## Roadmap

- Fix front end
- Planned future improvements for BallKnowledge include:
- Add fantasy stats insights
- Add player search by name instead of ID
- Add full team endpoints (roster, schedule, record)
- Add player comparison charts
- Add mobile optimization
- Add user accounts + custom watchlists

## Notes
- Front End Reads Data Through FetchAPI