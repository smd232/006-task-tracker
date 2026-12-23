// app.js: middleware + routes. Does NOT start listening.
const express = require("express");
const cors = require("cors");
const tasksRouter = require("./routes/tasks");
const connectDB = require("./db");

const app = express();

const origin = (process.env.FRONTEND_URL || "*").replace(/\/$/, "");
app.use(cors({ origin }));  // who may call us
app.use(express.json());    // read JSON bodies

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/tasks", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
}, tasksRouter);

// Anything else: a clean JSON 404
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

// Last safety net: any error nobody caught becomes JSON
app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Body is not valid JSON" });
  }
  res.status(500).json({ message: "Server error" });
});

module.exports = app;
