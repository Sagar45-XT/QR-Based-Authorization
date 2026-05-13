const User = require("../models/userModel");
const Room =require("../models/roomModel");
const AccessLog = require("../models/accessLogModel");

const scanRoomAccessService = async (userId, roomId) => {

  // FIND USER
  const user = await User.findById(userId);

  if (!user) {
    throw new Error(
      "User not found"
    );
  }

  // FIND ROOM
  const room = await Room.findById(roomId);
  if (!room) {
    throw new Error(
      "Room not found"
    );
  }

  // CHECK ACCESS
  const allowed = user.allowedRooms.some(
        (id) => id.toString() === roomId
  );

  // CREATE ACCESS LOG
  await AccessLog.create({
    user: user._id,
    room: room._id,
    status: allowed? "GRANTED": "DENIED",
  });
  return {
    allowed,
    room,
  };
};

module.exports = { scanRoomAccessService };