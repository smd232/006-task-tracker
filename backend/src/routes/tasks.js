// routes/tasks.js: the 5 CRUD endpoints
const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");
const { checkTask, pickFields } = require("../validate");

const router = express.Router();
const notFound = (res) => res.status(404).json({ message: "Task not found" });
const serverError = (res, error) => {
  console.error(error);
  res.status(500).json({ message: "Server error" });
};

// An id that is not a valid MongoDB id cannot exist, so answer 404
router.param("id", (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return notFound(res);
  next();
});

router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    serverError(res, error);
  }
});

router.get("/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return notFound(res);
    res.json(task);
  } catch (error) {
    serverError(res, error);
  }
});

router.post("/", async (req, res) => {
  const message = checkTask(req.body);
  if (message) return res.status(400).json({ message });
  try {
    const task = await Task.create(pickFields(req.body));
    res.status(201).json(task);
  } catch (error) {
    serverError(res, error);
  }
});

async function update(req, res) {
  const message = checkTask(req.body, true);
  if (message) return res.status(400).json({ message });
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, pickFields(req.body), {
      new: true,
      runValidators: true,
    });
    if (!task) return notFound(res);
    res.json(task);
  } catch (error) {
    serverError(res, error);
  }
}
router.put("/:id", update);
router.patch("/:id", update);

router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return notFound(res);
    res.json({ message: "Task deleted" });
  } catch (error) {
    serverError(res, error);
  }
});

module.exports = router;
