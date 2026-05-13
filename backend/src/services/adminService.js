const User = require("../models/userModel");
const Room = require("../models/roomModel");
const AccessLog = require("../models/accessLogModel");

const assignRoomService = async ( userId, roomId ) => {
  //CHECK USER
  const user = await User.findById(userId);
    if (!user) {
    throw new Error("User not found");
  }

  //CHECK ROOM
  const room = await Room.findById(roomId);

  if (!room) {
    throw new Error("Room not found");
  }

  //CHECK DUPLICATE
  const alreadyAssigned = user.allowedRooms.some(
      (id) => id.toString() === roomId
    );

  if (alreadyAssigned) {
    throw new Error(
      "Room already assigned"
    );
  }

  //ASSIGN ROOM
  user.allowedRooms.push(roomId);
    await user.save();
    return user;
};

const getAccessLogsService = async () =>{
  const logs = await AccessLog.find()
  .populate("user", "name email role")
  .populate("room", "roomName")
  .sort({ createdAt: -1 });
  return logs;
}

module.exports = { assignRoomService, getAccessLogsService };