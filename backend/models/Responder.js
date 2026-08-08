const mongoose = require("mongoose");

const responderSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      enum: ["Police", "Ambulance", "Volunteer"],
      default: "Police",
    },

    latitude: Number,

    longitude: Number,

    status: {
      type: String,
      enum: ["Available", "Busy", "Offline"],
      default: "Available",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Responder", responderSchema);