const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(

  {
    roomName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    allowedRoles: [
      {
        type: String,
        enum: ["ADMIN", "SUB_ADMIN", "EMPLOYEE"],
      },
    ],

    isActive: {
      type: Boolean,
      default: true,
    },
  },

  { timestamps: true }
);

module.exports = roomSchema;