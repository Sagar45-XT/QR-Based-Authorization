const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.get(
  "/admin",
  protect,
  authorizeRoles("ADMIN"),
  (req, res) => {
    res.json({ message: "Welcome Admin " });
  }
);

router.get(
  "/manager",
  protect,
  authorizeRoles("ADMIN", "SUB_ADMIN"),
  (req, res) => {
    res.json({ message: "Manager access granted" });
  }
);

router.get(
  "/employee",
  protect,
  authorizeRoles("ADMIN", "EMPLOYEE", "SUB_ADMIN"),
  (req, res) => {
    res.json({ message: "Welcome Employee" });
  }
);

module.exports = router;