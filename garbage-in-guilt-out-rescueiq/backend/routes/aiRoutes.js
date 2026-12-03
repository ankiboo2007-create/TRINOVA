import express from "express";

const router = express.Router();

router.post("/freshness", async (req, res) => {
  try {
    const response = await fetch(
      "http://127.0.0.1:8000/predict/freshness",  
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(req.body)
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(result);
    }

    res.json(result);

  } catch (error) {
    console.error("FreshGuard AI error:", error.message);

    res.status(503).json({
      success: false,
      message: "Python AI service is unavailable."
    });
  }
});

export default router;