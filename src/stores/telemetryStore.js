// backend/src/stores/telemetryStore.js
const fs = require("fs");
const path = require("path");

const TELEMETRY_DIR = path.join(__dirname, "..", "..", "data", "telemetry");

if (!fs.existsSync(TELEMETRY_DIR)) {
  fs.mkdirSync(TELEMETRY_DIR, { recursive: true });
}

function getFilePath(siteId) {
  return path.join(TELEMETRY_DIR, `${siteId}.json`);
}

function readTelemetry(siteId) {
  const filePath = getFilePath(siteId);
  if (!fs.existsSync(filePath)) return null;

  try {
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    console.error(`[TelemetryStore] Failed to read ${siteId}:`, err.message);
    return null;
  }
}

function writeTelemetry(siteId, data) {
  const filePath = getFilePath(siteId);
  const record = {
    siteId,
    ...data,
    lastSeen: new Date().toISOString(),
  };

  try {
    fs.writeFileSync(filePath, JSON.stringify(record, null, 2));
    console.log(`[TelemetryStore] Saved telemetry for ${siteId}`);
  } catch (err) {
    console.error(`[TelemetryStore] Failed to write ${siteId}:`, err.message);
  }
  return record;
}

module.exports = {
  upsertTelemetry(siteId, payload) {
    return writeTelemetry(siteId, payload);
  },

  getTelemetry(siteId) {
    return readTelemetry(siteId);
  },

  getAllTelemetry() {
    const files = fs.readdirSync(TELEMETRY_DIR);
    const result = {};

    files.forEach((file) => {
      if (file.endsWith(".json")) {
        const siteId = file.replace(".json", "");
        result[siteId] = readTelemetry(siteId);
      }
    });

    return result;
  },
};