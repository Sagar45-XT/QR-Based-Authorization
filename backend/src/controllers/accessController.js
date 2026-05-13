const { scanRoomAccessService } = require("../services/accessService");

const scanRoomAccess = async (req, res) => {
  try {
    const { roomId } = req.body;
    const result = await scanRoomAccessService(
      req.user.id,
      roomId
    );

    // ACCESS DENIED
    if (!result.allowed) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized Access",
      });
    }

    // ACCESS GRANTED
    res.status(200).json({
      success: true,
      message: "Access Granted",
      room: result.room.roomName,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Invailid roomId, please enter correct rooId"
    });
  }
};

module.exports = { scanRoomAccess };