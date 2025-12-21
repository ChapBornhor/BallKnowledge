import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(bodyParser.json());
app.use(cors());
app.use(express.json());

// ----------------------------------
// API-Sports (NBA API)
// ----------------------------------
const API_KEY = process.env.API_SPORTS_KEY;
const BASE_URL = "https://v2.nba.api-sports.io";

if (!API_KEY) {
  console.warn("⚠️ Missing API_SPORTS_KEY in .env");
}

// ----------------------------------
// Supabase Client
// ----------------------------------
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

// ----------------------------------
// Health Check
// ----------------------------------
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// ----------------------------------
// GET Games by Date
// ----------------------------------
app.get("/api/games/date/:date", async (req, res) => {
  const { date } = req.params;

  try {
    const response = await fetch(`${BASE_URL}/games?date=${date}`, {
      headers: {
        "x-apisports-key": API_KEY,
      },
    });

    const raw = await response.text();
    console.log("🔍 RAW API RESPONSE:", raw);

    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      return res.status(500).json({ error: "Invalid JSON from API", raw });
    }

    res.json(data);

  } catch (error) {
    console.error("❌ API-Sports fetch error:", error);
    res.status(500).json({ error: "Failed to fetch games." });
  }
});

// ----------------------------------
// GET Player Statistics
// ----------------------------------
app.get("/api/statistics/player/:playerId", async (req, res) => {
  const { playerId } = req.params;

  try {
    const response = await fetch(`${BASE_URL}/players?id=${playerId}`, {
      headers: {
        "x-apisports-key": API_KEY,
      },
    });

    const raw = await response.text();
    console.log("🔍 RAW PLAYER RESPONSE:", raw);

    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      return res.status(500).json({ error: "Invalid JSON from API", raw });
    }

    res.json(data);

  } catch (error) {
    console.error("❌ API-Sports Player fetch error:", error);
    res.status(500).json({ error: "Failed to fetch player stats." });
  }
});

// ----------------------------------
// SAVE Recent Player to Supabase
// ----------------------------------
app.post("/api/recent", async (req, res) => {
  const { playerId, playerName } = req.body;

  if (!playerId || !playerName) {
    return res.status(400).json({ error: "playerId and playerName required" });
  }

  const { data, error } = await supabase
    .from("recent_players")
    .insert([{ player_id: playerId, player_name: playerName }]);

  if (error) {
    console.error("Supabase insert error:", error);
    return res.status(500).json({ error: "Failed to save recent player." });
  }

  res.json({ message: "Saved", data });
});

// ----------------------------------
// GET Recent Players From Supabase
// ----------------------------------
app.get("/api/recent", async (_req, res) => {
  const { data, error } = await supabase
    .from("recent_players")
    .select("*")
    .order("viewed_at", { ascending: false })
    .limit(10);

  if (error) {
    console.error("Supabase fetch error:", error);
    return res.status(500).json({ error: "Failed to fetch recent players." });
  }

  res.json(data);
});

app.get("/api/standings/:league/:season", async (req, res) => {
  const { league, season } = req.params;

  try {
    const response = await fetch(
      `https://v2.nba.api-sports.io/standings?league=${league}&season=${season}`,
      {
        headers: {
          "x-apisports-key": process.env.API_SPORTS_KEY
        }
      }
    );

    const data = await response.json();

    // API-Sports returns { response: [] }
    return res.json(data.response || []);
  } catch (err) {
    console.error("Standings error:", err);
    res.status(500).json({ error: "Failed to fetch standings." });
  }
});

// ----------------------------------
// Start Server
// ----------------------------------
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});