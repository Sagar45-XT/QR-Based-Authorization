const express = require("express");
const router = express.Router();
const { scanRoomAccess } = require("../controllers/accessController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/scanRoom", authMiddleware, scanRoomAccess);

module.exports = router;