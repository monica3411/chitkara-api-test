const express = require("express");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(express.json());

const EMAIL = "monica1906.be23@chitkara.edu.in";

/* ---------- HELPERS ---------- */

const fibonacci = (n) => {
  const arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr.push(arr[i - 1] + arr[i - 2]);
  }
  return arr.slice(0, n);
};

const isPrime = (num) => {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
};

const hcf = (a, b) => (b === 0 ? a : hcf(b, a % b));
const lcm = (a, b) => (a * b) / hcf(a, b);

/* ---------- ROUTES ---------- */

app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL,
  });
});

app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    if (body.fibonacci !== undefined) {
      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: fibonacci(body.fibonacci),
      });
    }

    if (body.prime !== undefined) {
      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: body.prime.filter(isPrime),
      });
    }

    if (body.lcm !== undefined) {
      const result = body.lcm.reduce((a, b) => lcm(a, b));
      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: result,
      });
    }

    if (body.hcf !== undefined) {
      const result = body.hcf.reduce((a, b) => hcf(a, b));
      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: result,
      });
    }

    if (body.AI !== undefined) {
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          contents: [{ parts: [{ text: body.AI }] }],
        }
      );

      const answer =
        response.data.candidates[0].content.parts[0].text.split(" ")[0];

      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: answer,
      });
    }

    return res.status(400).json({
      is_success: false,
      message: "Invalid input format",
    });
  } catch (error) {
    return res.status(500).json({
      is_success: false,
      error: "Internal Server Error",
    });
  }
});

/* ---------- SERVER ---------- */

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
