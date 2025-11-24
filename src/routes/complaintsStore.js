const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "../data/complaints.json");

// GET all complaints
router.get("/", (req, res) => {
    try {
        const data = fs.readFileSync(dbPath);
        const complaints = JSON.parse(data);
        res.json(complaints);
    } catch (err) {
        res.status(500).json({ error: "Cannot read complaints DB" });
    }
});

// CREATE complaint
router.post("/", (req, res) => {
    try {
        const data = fs.readFileSync(dbPath);
        const complaints = JSON.parse(data);

        const newComplaint = {
            id: complaints.length + 1,
            ...req.body,
            createdAt: new Date().toISOString()
        };

        complaints.push(newComplaint);

        fs.writeFileSync(dbPath, JSON.stringify(complaints, null, 2));
        res.json({ message: "Complaint added", data: newComplaint });
    } catch (err) {
        res.status(500).json({ error: "Failed to write complaints DB" });
    }
});

module.exports = router;
