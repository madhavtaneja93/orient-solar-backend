const express = require("express");
const router = express.Router();
const store = require("../stores/complaintsStore");

// GET ALL
router.get("/", (req, res) => {
  res.json(store.getAll());
});

// CREATE
router.post("/", (req, res) => {
  const created = store.add(req.body || {});
  res.status(201).json(created);
});

// UPDATE STATUS
router.patch("/:id/status", (req, res) => {
  const { status } = req.body;
  if (!status) return res.status(400).json({ error: "Missing status" });

  const updated = store.updateStatus(req.params.id, status);
  if (!updated) return res.status(404).json({ error: "Not found" });

  res.json(updated);
});

module.exports = router;
