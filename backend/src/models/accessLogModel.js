const mongoose = require("mongoose");

const accessLogSchema = require("../schemas/accessLogSchema");

const AccessLog = mongoose.model("AccessLog", accessLogSchema);

module.exports = AccessLog;