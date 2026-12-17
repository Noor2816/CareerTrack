
const express = require("express");
const router = express.Router();

const JOB_API =
  "https://mcp.youth4work.com/api/v1/public/tools/search_jobs";

router.get("/", async (req, res) => {
  try {
    const query = (req.query.query || "software developer").trim();
    const type = req.query.type;
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);

    const requestBody = { query, page };

    if (type) {
      requestBody.type = type;
    }

    const response = await fetch(JOB_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      return res.status(502).json({
        message: "The external job service is temporarily unavailable.",
      });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Job search error:", error.message);

    res.status(500).json({
      message: "Unable to fetch jobs. Please try again.",
    });
  }
});

module.exports = router;
