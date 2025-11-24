const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "..", "data", "complaints.json");

function readDb() {
  if (!fs.existsSync(DB_PATH)) fs.writeFileSync(DB_PATH, "[]");
  return JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

module.exports = {
  getAll() {
    return readDb();
  },

  add(payload) {
    const db = readDb();
    const id = db.length + 1;

    const record = {
      id,
      status: "OPEN",
      createdAt: new Date().toISOString(),
      ...payload,
    };

    db.push(record);
    writeDb(db);
    return record;
  },

  updateStatus(id, status) {
    const db = readDb();
    const item = db.find((c) => c.id == id);
    if (!item) return null;

    item.status = status;
    item.updatedAt = new Date().toISOString();
    writeDb(db);
    return item;
  },
};
