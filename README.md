# 🏀 BallKnowledge
Inst377 Final Project
## Project Description

BallKnowledge is a web application designed to make NBA statistics easier to explore, compare, and understand.

NBA data is often scattered across multiple platforms, making it difficult for fans, fantasy players, and analysts to quickly compare player performance or track season trends. BallKnowledge addresses this problem by pulling real-time and historical data from the NBA API and presenting it through interactive dashboards, comparison tools, and visualizations.

Users can search for players, compare two players side-by-side, view detailed season summaries, browse team information, and explore daily game schedules—all within a single, intuitive interface.

The goal of BallKnowledge is to centralize the most important NBA information into one accessible, easy-to-use application.

## Target Browsers

BallKnowledge is optimized for desktop web browsers to ensure consistent performance, accurate data rendering, and smooth user interaction.

The application has been tested and is supported on the following browsers:
- Google Chrome
- Firefox
- Safari
- Microsoft Edge

## Link to Developer Manual

For detailed technical documentation, setup instructions, and maintenance guidelines, please refer to the Developer Manual:
[Developer Manual](docs/developer-manual.md)

## 🛠️ Developer Manual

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
REACT_APP_API_URL=https://your-backend-url.onrender.com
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
npm start
```
The frontend server will run on:
http://localhost:3000


The frontend fetches data from the backend’s API to display NBA statistics and visualizations.

## Backend API Endpoints

The backend exposes several REST API endpoints that allow the frontend to retrieve NBA data, player statistics, and team information.

**GET** `/api/games?date=YYYY-MM-DD`

Returns all NBA games for a specified date, including team matchups, scores, and game status.

### Player Leaderboards

**GET** `/api/leaderboards/players`

Returns the top 5 NBA players based on:
- Points per game (PPG)
- Rebounds per game (RPG)
- Assists per game (APG)

### Standings

**GET** `/api/leaderboards/standings`

Returns current NBA standings grouped by conference.

### Player Information

**GET** `/api/player/:id`

Returns player profile information and season averages.

**GET** `/api/player/:id/gamelog`

Returns the player’s most recent game logs.

### Player Comparison

**POST** `/api/compare`

Compares two players based on statistical performance.

### Team Information

**GET** `/api/team/:id`  
Returns team details including logo, conference, record, and ranking.

**GET** `/api/team/:id/games`  
Returns the team’s last five games and next scheduled game.

**GET** `/api/team/:id/roster`  
Returns the full team roster, including player positions and jersey numbers.

## Known Bugs and Limitations

- Player search may return duplicate results.
- Charts may load slowly on lower-end devices.
- Cached Supabase data requires manual refreshing.

## Roadmap

Planned future improvements for BallKnowledge include:

- Adding fantasy basketball insights and recommendations
- Improving mobile responsiveness and optimization
- Implementing user accounts and player watchlists