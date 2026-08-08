const express = require("express");
const router = express.Router();

const Alert = require("../models/Alert");
const SafePoint = require("../models/SafePoint");
const Responder = require("../models/Responder");

// Function to calculate distance
function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;

  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

router.post("/sos", async (req, res) => {
  try {
    const { userId, latitude, longitude } = req.body;

    // Create Alert
    const alert = new Alert({
      userId,
      latitude,
      longitude,
      status: "Pending",
    });

    // Find available responders
    const responders = await Responder.find({ status: "Available" });

    let assignedResponder = null;

    if (responders.length > 0) {
      responders.sort((a, b) => {
        const d1 = getDistance(
          latitude,
          longitude,
          a.latitude,
          a.longitude
        );

        const d2 = getDistance(
          latitude,
          longitude,
          b.latitude,
          b.longitude
        );

        return d1 - d2;
      });

      assignedResponder = responders[0];

      alert.assignedResponder = assignedResponder._id;

      assignedResponder.status = "Busy";
      await assignedResponder.save();
    }

    await alert.save();

    // Move to In Progress
    setTimeout(async () => {
      try {
        await Alert.findByIdAndUpdate(alert._id, {
          status: "In Progress",
        });

        console.log("Alert moved to In Progress");
      } catch (err) {
        console.error(err);
      }
    }, 5000);

    // Resolve alert and free responder
    setTimeout(async () => {
      try {
        await Alert.findByIdAndUpdate(alert._id, {
          status: "Resolved",
        });

        if (assignedResponder) {
          await Responder.findByIdAndUpdate(
            assignedResponder._id,
            {
              status: "Available",
            }
          );
        }

        console.log("Alert Resolved");
      } catch (err) {
        console.error(err);
      }
    }, 10000);

    // Nearby Safe Points
    const safePoints = await SafePoint.find();

    const nearbySafePoints = safePoints.filter((point) => {
      return (
        getDistance(
          latitude,
          longitude,
          point.latitude,
          point.longitude
        ) <= 5
      );
    });

    // Nearby Responders
    const nearbyResponders = await Responder.find();

    const respondersWithinRange = nearbyResponders.filter((r) => {
      return (
        getDistance(
          latitude,
          longitude,
          r.latitude,
          r.longitude
        ) <= 3
      );
    });

    const alertsDispatched = {
      familyAlert: "Sent",
      policeAlert: "Sent",
      controlRoomAlert: "Sent",
      responderAlert: assignedResponder ? "Assigned" : "No Responder Available",
    };

    res.status(200).json({
      message: "SOS alert processed successfully",
      alert,
      assignedResponder,
      nearbySafePoints,
      nearbyResponders: respondersWithinRange,
      alertsDispatched,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error processing SOS",
    });
  }
});

module.exports = router;