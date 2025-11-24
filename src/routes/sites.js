// // // // const express = require("express");
// // // // const router = express.Router();
// // // // const path = require("path");
// // // // const fs = require("fs");

// // // // // Load sites.json from correct path
// // // // const sitesPath = path.join(__dirname, "../data/sites.json");

// // // // // ---- GET ALL SITES ----
// // // // router.get("/", (req, res) => {
// // // //   const merged = sites.map(site => {
// // // //     const t = latestTelemetry[site.id] || {};
// // // //     return {
// // // //       ...site,
// // // //       batterySOC: t.battery_soc ?? site.batterySOC,
// // // //       pvPower: t.pv_power ?? site.pvPower,
// // // //       loadPower: t.load_power ?? site.loadPower,
// // // //       lastSeen: t.lastSeen ?? site.lastSeen
// // // //     };
// // // //   });
// // // //   res.json(merged);
// // // // });


// // // // module.exports = router;

// // // // backend/src/routes/sites.js
// // // const express = require("express");
// // // const fs = require("fs");
// // // const path = require("path");

// // // const router = express.Router();

// // // const SITES_FILE = path.join(__dirname, "..", "data", "sites.json");

// // // function loadSites() {
// // //   try {
// // //     const raw = fs.readFileSync(SITES_FILE, "utf8");
// // //     const data = JSON.parse(raw);
// // //     // expect an array; fallback to []
// // //     return Array.isArray(data) ? data : [];
// // //   } catch (err) {
// // //     console.error("[SITES] Failed to read sites.json:", err.message);
// // //     return [];
// // //   }
// // // }

// // // // GET /api/sites  → list all sites
// // // router.get("/", (req, res) => {
// // //   const sites = loadSites();
// // //   return res.json(sites);
// // // });

// // // // GET /api/sites/:id  → single site by id / siteId
// // // router.get("/:id", (req, res) => {
// // //   const sites = loadSites();
// // //   const id = req.params.id;

// // //   const site =
// // //     sites.find((s) => s.id === id) ||
// // //     sites.find((s) => s.siteId === id);

// // //   if (!site) {
// // //     return res.status(404).json({ error: "Site not found" });
// // //   }
// // //   return res.json(site);
// // // });

// // // module.exports = router;

// // // backend/src/routes/sites.js
// // const express = require("express");
// // const fs = require("fs");
// // const path = require("path");
// // const router = express.Router();
// // const telemetryStore = require("../stores/telemetryStore");

// // const sitesPath = path.join(__dirname, "..", "data", "sites.json");
// // let baseSites = [];

// // function loadSites() {
// //   try {
// //     baseSites = JSON.parse(fs.readFileSync(sitesPath, "utf8"));
// //   } catch (err) {
// //     console.error("[SITES] Failed to load sites.json", err);
// //     baseSites = [];
// //   }
// // }

// // loadSites();

// // // GET /api/sites
// // router.get("/", (req, res) => {
// //   const { status } = req.query;

// //   const telemetryMap = telemetryStore.getAllTelemetry();

// //   const merged = baseSites.map((site) => {
// //     const live = telemetryMap[site.id];
// //     return {
// //       ...site,
// //       batterySoc:
// //         live && typeof live.batterySoc !== "undefined"
// //           ? live.batterySoc
// //           : site.batterySoc ?? null,
// //       lastSeen: live?.receivedAt || site.lastSeen || null,
// //     };
// //   });

// //   let filtered = merged;
// //   if (status) {
// //     const target = status.toLowerCase();
// //     filtered = merged.filter(
// //       (s) => (s.status || "").toLowerCase() === target
// //     );
// //   }

// //   res.json(filtered);
// // });

// // module.exports = router;

// // backend/src/routes/sites.js
// const express = require("express");
// const router = express.Router();
// const fs = require("fs");
// const path = require("path");

// const DB_PATH = path.join(__dirname, "../data/sites.json");

// router.get("/", (req, res) => {
//   const sites = JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
//   res.json(sites);
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const store = require("../stores/sitesStore");

// GET all sites
router.get("/", (req, res) => {
  res.json(store.getAll());
});

// GET single site
router.get("/:id", (req, res) => {
  const site = store.getById(req.params.id);
  if (!site) return res.status(404).json({ error: "Site not found" });
  res.json(site);
});

module.exports = router;
