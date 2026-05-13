const express = require("express");
const router = express.Router();
const Room = require("../models/roomModel");

router.post("/create-room", async (req, res) => {

  try {
    const room = await Room.create(req.body);
    res.status(201).json({
      success: true,
      room,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

router.get("/all-rooms", async (req, res) => {
  try {
    const rooms = await Room.find();
    res.status(200).json({
      success: true,
      rooms,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;