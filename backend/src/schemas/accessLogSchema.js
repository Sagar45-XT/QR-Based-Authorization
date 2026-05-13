const mongoose = require("mongoose");

const accessLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    room: {
      type:
      mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true,
    },
    status: {
      type: String,
      enum: [
        "GRANTED",
        "DENIED",
      ],
        required: true,
    },
  },
  { timestamps: true }
);

module.exports = accessLogSchema;