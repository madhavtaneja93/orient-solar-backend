const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "..", "data", "sites.json");

function readSites() {
  try {
    const raw = fs.readFileSync(DB_PATH, "utf8");
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

function writeSites(sites) {
  fs.writeFileSync(DB_PATH, JSON.stringify(sites, null, 2), "utf8");
}

module.exports = {
  getAll() {
    return readSites();
  },

  getById(id) {
    return readSites().find((s) => s.id === id || s.siteId === id) || null;
  },

  upsert(site) {
    const sites = readSites();
    const idx = sites.findIndex((s) => s.id === site.id);
    if (idx >= 0) {
      sites[idx] = { ...sites[idx], ...site };
    } else {
      sites.push(site);
    }
    writeSites(sites);
    return site;
  },
};
