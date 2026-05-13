const express = require("express");
const router = express.Router();
const  authMiddleware  = require("../middleware/authMiddleware");
const  roleMiddleware  = require("../middleware/roleMiddleware");

const { 
    assignRoomToUser,
    generateQRForRoom,
    getAccessLog } = require("../controllers/adminController");


router.post("/assignRoom", authMiddleware, roleMiddleware("ADMIN"), assignRoomToUser);
router.get("/generateQR/:roomId", authMiddleware, roleMiddleware("ADMIN"), generateQRForRoom );
router.get("/accessLogs", authMiddleware, roleMiddleware("ADMIN"), getAccessLog);

module.exports = router;