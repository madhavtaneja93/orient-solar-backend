const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const healthRouter = require("./routes/health");
const sitesRouter = require("./routes/sites");
const complaintsRouter = require("./routes/complaints");
const telemetryRouter = require("./routes/telemetry");

const app = express();
const PORT = 4000;

app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/health", healthRouter);
app.use("/api/sites", sitesRouter);
app.use("/api/complaints", complaintsRouter);
app.use("/api/telemetry", telemetryRouter);

app.get("/", (req, res) => {
  res.json({ msg: "Orient Solar Backend OK" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`ORIENT SOLAR BACKEND RUNNING`);
  console.log(`http://localhost:${PORT}`);
  console.log(`http://${require("ip").address()}:${PORT}`); // shows LAN IP
});