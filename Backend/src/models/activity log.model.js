const mongoose = require("mongoose");

const logSchema = new mongoose.Schema({
  action: String,
  resumeId: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("ActivityLog", logSchema);