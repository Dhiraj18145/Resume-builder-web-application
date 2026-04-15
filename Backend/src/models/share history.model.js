const mongoose = require("mongoose");

const shareSchema = new mongoose.Schema({
  resumeId: String,
  method: String,
  recipient: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("ShareHistory", shareSchema);