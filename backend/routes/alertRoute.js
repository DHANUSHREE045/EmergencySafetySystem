const express = require("express");
const router = express.Router();

const Alert = require("../models/Alert");

console.log("Alert Route Loaded");

/* ===========================================
   GET ALL ALERTS
=========================================== */

router.get("/alerts", async (req, res) => {
  try {
    const alerts = await Alert.find().sort({ createdAt: -1 });

    res.json(alerts);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error fetching alerts",
    });
  }
});

/* ===========================================
   GET ALERT BY ID
=========================================== */

router.get("/alert/:id", async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id);

    if (!alert) {
      return res.status(404).json({
        message: "Alert not found",
      });
    }

    res.json(alert);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

/* ===========================================
   UPDATE ALERT STATUS
=========================================== */

router.put("/alert/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const updatedAlert = await Alert.findByIdAndUpdate(
      req.params.id,
      {
        status,
      },
      {
        new: true,
      }
    );

    if (!updatedAlert) {
      return res.status(404).json({
        message: "Alert not found",
      });
    }

    res.json({
      message: "Alert status updated successfully",
      alert: updatedAlert,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error updating alert",
    });
  }
});

/* ===========================================
   DELETE ALERT
=========================================== */

router.delete("/alert/:id", async (req, res) => {
  try {
    const deletedAlert = await Alert.findByIdAndDelete(req.params.id);

    if (!deletedAlert) {
      return res.status(404).json({
        message: "Alert not found",
      });
    }

    res.json({
      message: "Alert deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error deleting alert",
    });
  }
});

module.exports = router;