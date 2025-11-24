// const express = require("express");
// const router = express.Router();

// router.get("/", (req, res) => {
//   res.json({
//     status: "ok",
//     service: "orient-solar-backend",
//     time: new Date().toISOString()
//   });
// });

// module.exports = router;

const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({ status: "ok", ts: new Date().toISOString() });
});

module.exports = router;
