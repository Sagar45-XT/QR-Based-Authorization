const { assignRoomService, getAccessLogsService } = require("../services/adminService");
const generateRoomQR = require("../utils/generateRoomQr");
const Room = require("../models/roomModel");

const assignRoomToUser = async (req, res) => {
try{
    const { userId, roomId } = req.body;
    const updatedUser = await assignRoomService(
      userId,
      roomId
    );
    res.status(200).json({
      success: true,
      message:
      "Room assigned successfully",
      user: updatedUser,
    });
  }catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const generateQRForRoom = async (req, res) => {
  try {
    const { roomId } = req.params;
    const room = await Room.findById(roomId);
    if(!room){
      return res.status(404).json({
        success:false,
        message: "Room not found",
      });
    };
    
    const qr = await generateRoomQR(roomId);
    res.status(200).json({
      success: true,
      qr,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAccessLog = async (req, res) => {
  try{
      const logs = await getAccessLogsService();
      res.json({
        success: true,
        logs,
      })
  }catch(error){
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { assignRoomToUser, generateQRForRoom, getAccessLog };