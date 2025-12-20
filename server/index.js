const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(bodyParser.json());
app.use(cors());
app.use(express.json());

const rapidApiKey = process.env.RAPIDAPI_KEY;
const rapidApiHost = process.env.RAPIDAPI_HOST;

if (!rapidApiKey) {
  console.warn("Missing RAPIDAPI_KEY in server/.env");
}

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/games/date/:date", async (req, res) => {
  const { date } = req.params;

  if (!date) {
    return res.status(400).json({ error: "Date is required." });
  }

  try {
    const response = await fetch(
      `https://${rapidApiHost}/games/date/${date}`,
      {
        headers: {
          "X-RapidAPI-Key": rapidApiKey,
          "X-RapidAPI-Host": rapidApiHost,
        },
      }
    );

    if (!response.ok) {
      const text = await response.text();
      return res
        .status(response.status)
        .json({ error: "RapidAPI error", details: text });
    }

    const data = await response.json();
    return res.json(data);
  } catch (error) {
    console.error("RapidAPI request failed:", error);
    return res.status(500).json({ error: "Failed to fetch games." });
  }

  console.log('Request:', req.body);
  res.send(req.body);
});

app.get("/api/statistics/player/:playerId", async (req, res) => {
  const { playerId } = req.params;

  if (!playerId) {
    return res.status(400).json({ error: "Player ID is required." });
  }

  try {
    const response = await fetch(
      `https://${rapidApiHost}/statistics/players/playerId/${playerId}`,
      {
        headers: {
          "X-RapidAPI-Key": rapidApiKey,
          "X-RapidAPI-Host": rapidApiHost,
        },
      }
    );

    if (!response.ok) {
      const text = await response.text();
      return res
        .status(response.status)
        .json({ error: "RapidAPI error", details: text });
    }

    const data = await response.json();
    return res.json(data);
  } catch (error) {
    console.error("RapidAPI request failed:", error);
    return res
      .status(500)
      .json({ error: "Failed to fetch player statistics." });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
