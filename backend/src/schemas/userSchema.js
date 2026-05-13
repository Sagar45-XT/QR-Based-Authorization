const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["ADMIN", "SUB_ADMIN","EMPLOYEE"],
      default: "EMPLOYEE",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    allowedRooms: [
    {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Room",
    },
  ],
  },
  { timestamps: true }
);

module.exports = userSchema;