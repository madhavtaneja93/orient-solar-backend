// // // // // backend/src/routes/telemetry.js
// // // // const express = require("express");
// // // // const router = express.Router();

// // // // // simple in-memory store: latest telemetry per site
// // // // const latestTelemetry = {};

// // // // // POST /api/telemetry/:siteId  -> called by ESP32
// // // // router.post("/:siteId", (req, res) => {
// // // //   const siteId = req.params.siteId;
// // // //   const payload = req.body || {};

// // // //   latestTelemetry[siteId] = {
// // // //     siteId,
// // // //     ...payload,
// // // //     receivedAt: new Date().toISOString(),
// // // //   };

// // // //   console.log("[TELEMETRY] Update for", siteId, latestTelemetry[siteId]);

// // // //   return res.json({ status: "ok" });
// // // // });

// // // // // GET /api/telemetry/:siteId  -> used by dashboard / debugging
// // // // router.get("/:siteId", (req, res) => {
// // // //   const siteId = req.params.siteId;
// // // //   const data = latestTelemetry[siteId];

// // // //   if (!data) {
// // // //     return res.status(404).json({ error: "No telemetry yet for this site" });
// // // //   }
// // // //   return res.json(data);
// // // // });

// // // // module.exports = router;

// // // // backend/src/routes/telemetry.js
// // // const express = require("express");
// // // const router = express.Router();
// // // const telemetryStore = require("../stores/telemetryStore");

// // // // POST /api/telemetry/:siteId  -> called by ESP32
// // // router.post("/:siteId", (req, res) => {
// // //   const siteId = req.params.siteId;
// // //   const payload = req.body || {};

// // //   telemetryStore.setTelemetry(siteId, payload);

// // //   console.log("[TELEMETRY] Update for", siteId, telemetryStore.getTelemetry(siteId));

// // //   return res.json({ status: "ok" });
// // // });

// // // // GET /api/telemetry/:siteId  -> for dashboard / debugging
// // // router.get("/:siteId", (req, res) => {
// // //   const siteId = req.params.siteId;
// // //   const data = telemetryStore.getTelemetry(siteId);

// // //   if (!data) {
// // //     return res.status(404).json({ error: "No telemetry yet for this site" });
// // //   }
// // //   return res.json(data);
// // // });

// // // module.exports = router;

// // // backend/src/routes/telemetry.js

// // const express = require("express");
// // const router = express.Router();

// // const store = require("../stores/telemetryStore");
// // const telemetryBySite = new Map();

// // /**
// //  * POST /api/telemetry/:siteId
// //  * Save telemetry from ESP32
// //  */
// // router.post("/:siteId", (req, res) => {
// //   const { siteId } = req.params;
// //   const payload = req.body;

// //   if (!payload || Object.keys(payload).length === 0) {
// //     return res.status(400).json({ error: "Empty telemetry payload" });
// //   }

// //   store.set(siteId, payload);
// //   return res.json({ status: "ok", saved: payload });
// // });

// // /**
// //  * GET /api/telemetry/:siteId
// //  * Returns latest telemetry
// //  */
// // router.get("/:siteId", (req, res) => {
// //   const { siteId } = req.params;

// //   const data = store.get(siteId);
// //   if (!data) {
// //     return res.status(404).json({ error: "No telemetry" });
// //   }

// //   return res.json(data);
// // });

// // module.exports = router;


// const express = require("express");
// const router = express.Router();
// const store = require("../stores/telemetryStore");

// // POST /api/telemetry/:siteId   ← ESP32 sends here
// router.post("/:siteId", (req, res) => {
//   const { siteId } = req.params;
//   const payload = req.body || {};

//   if (!siteId) {
//     return res.status(400).json({ error: "siteId required" });
//   }

//   const saved = store.upsertTelemetry(siteId, payload);
//   console.log("Telemetry update from", siteId, JSON.stringify(saved));
//   res.json({ status: "ok" });
// });

// // GET /api/telemetry/:siteId   ← app + dashboard read here
// router.get("/:siteId", (req, res) => {
//   const { siteId } = req.params;
//   const record = store.getTelemetry(siteId);

//   if (!record) {
//     return res.status(404).json({ error: "No telemetry" });
//   }
//   res.json(record);
// });

// module.exports = router;

// backend/src/routes/telemetry.js
const express = require("express");
const router = express.Router();
const store = require("../stores/telemetryStore");

// POST /api/telemetry/:siteId  ← ESP32 sends here
router.post("/:siteId", (req, res) => {
  const { siteId } = req.params;
  const payload = req.body;

  if (!siteId || !payload || Object.keys(payload).length === 0) {
    return res.status(400).json({ error: "Invalid siteId or empty payload" });
  }

  const saved = store.upsertTelemetry(siteId, payload);
  console.log(`[TELEMETRY] Received from ${siteId} → PV: ${payload.pvPower}kW | SOC: ${payload.batterySOC}%`);
  
  res.json({ status: "ok", receivedAt: saved.lastSeen });
});

// GET /api/telemetry/:siteId  ← Flutter App + Dashboard
router.get("/:siteId", (req, res) => {
  const data = store.getTelemetry(req.params.siteId);

  if (!data) {
    return res.status(404).json({ 
      error: "No telemetry data yet", 
      tip: "Wait for ESP32 to send first packet" 
    });
  }

  res.json(data);
});

// Optional: GET all latest telemetry (for future fleet overview)
router.get("/", (req, res) => {
  res.json(store.getAllTelemetry());
});

module.exports = router;