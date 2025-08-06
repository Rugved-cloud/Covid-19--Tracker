const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 5000;
app.use(cors());

// Global COVID data
app.get("/api/covid/global", async (req, res) => {
  try {
    const { data } = await axios.get("https://disease.sh/v3/covid-19/all");
    res.json({
      country: "Global",
      cases: data.cases,
      deaths: data.deaths,
      recovered: data.recovered,
    });
  } catch (err) {
    console.error("🌐 Global fetch error:", err.message);
    res.status(500).json({ error: "Failed to fetch global data" });
  }
});

// Country-specific COVID data
app.get("/api/covid/:country", async (req, res) => {
  try {
    const country = req.params.country;
    const { data } = await axios.get(
      `https://disease.sh/v3/covid-19/countries/${country}`
    );
    res.json({
      country: data.country,
      cases: data.cases,
      deaths: data.deaths,
      recovered: data.recovered,
    });
  } catch (err) {
    console.error("❌ Country fetch error:", err.message);
    res.status(500).json({ error: "Failed to fetch country data" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
