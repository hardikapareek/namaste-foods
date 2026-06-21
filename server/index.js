// Simple proxy server to get around the browser CORS error.
//
// The browser blocks JS from reading Swiggy's API response directly because
// Swiggy doesn't send back an Access-Control-Allow-Origin header for our
// origin. CORS is a *browser* restriction though - it doesn't apply to
// server-to-server requests. So this tiny Express server fetches Swiggy's
// API itself (no browser involved, no CORS), and then re-serves that data
// to our frontend from our own origin (localhost:5000), with permissive
// CORS headers of our own so the frontend (running on Parcel's dev server)
// is allowed to read it.
//
// Run with: npm run server   (or npm run dev to run both frontend + server)

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());

// Pretend to be a normal browser - Swiggy's API can be picky about requests
// that don't look like they came from a browser.
const SWIGGY_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
  Accept: "application/json",
};

app.get("/api/restaurants", async (req, res) => {
  try {
    const { lat = "12.9351929", lng = "77.62448069999999" } = req.query;
    const swiggyUrl = `https://www.swiggy.com/dapi/restaurants/list/v5?lat=${lat}&lng=${lng}&page_type=DESKTOP_WEB_LISTING`;

    const swiggyRes = await fetch(swiggyUrl, { headers: SWIGGY_HEADERS });
    if (!swiggyRes.ok) {
      throw new Error(`Swiggy responded with status ${swiggyRes.status}`);
    }
    const data = await swiggyRes.json();
    res.json(data);
  } catch (err) {
    console.error("Failed to fetch restaurant list from Swiggy:", err.message);
    res.status(502).json({ error: "Failed to fetch restaurants from Swiggy" });
  }
});

app.get("/api/menu/:resId", async (req, res) => {
  try {
    const { resId } = req.params;
    const { lat = "12.9351929", lng = "77.62448069999999" } = req.query;
    const swiggyUrl = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=${lat}&lng=${lng}&restaurantId=${resId}`;

    const swiggyRes = await fetch(swiggyUrl, { headers: SWIGGY_HEADERS });
    if (!swiggyRes.ok) {
      throw new Error(`Swiggy responded with status ${swiggyRes.status}`);
    }
    const data = await swiggyRes.json();
    res.json(data);
  } catch (err) {
    console.error("Failed to fetch menu from Swiggy:", err.message);
    res.status(502).json({ error: "Failed to fetch menu from Swiggy" });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`);
  console.log(`Try: http://localhost:${PORT}/api/restaurants?lat=12.9351929&lng=77.62448069999999&page_type=DESKTOP_WEB_LISTING`);
});
