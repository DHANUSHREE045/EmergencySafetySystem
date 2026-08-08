const express = require("express");
const router = express.Router();

const Alert = require("../models/Alert");
const SafePoint = require("../models/SafePoint");
const Responder = require("../models/Responder");

router.get("/dashboard", async (req, res) => {
  try {
    const totalAlerts = await Alert.countDocuments();
    const totalSafePoints = await SafePoint.countDocuments();
    const totalResponders = await Responder.countDocuments();

    const pendingAlerts = await Alert.countDocuments({
      status: "Pending",
    });

    const inProgressAlerts = await Alert.countDocuments({
      status: "In Progress",
    });

    const resolvedAlerts = await Alert.countDocuments({
      status: "Resolved",
    });

    const falseAlerts = await Alert.countDocuments({
      status: "False Alert",
    });

    const recentAlerts = await Alert.find()
      .sort({ createdAt: -1 })
      .limit(5);

    // Alerts grouped by date
    const alertsPerDay = await Alert.aggregate([
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$createdAt",
            },
          },
          count: { $sum: 1 },
        },
      },
      {
        $sort: {
          _id: 1,
        },
      },
    ]);

    // Status distribution
    const statusDistribution = [
      {
        status: "Pending",
        count: pendingAlerts,
      },
      {
        status: "In Progress",
        count: inProgressAlerts,
      },
      {
        status: "Resolved",
        count: resolvedAlerts,
      },
      {
        status: "False Alert",
        count: falseAlerts,
      },
    ];

    res.json({
      totalAlerts,
      totalSafePoints,
      totalResponders,

      pendingAlerts,
      inProgressAlerts,
      resolvedAlerts,
      falseAlerts,

      recentAlerts,

      alertsPerDay,
      statusDistribution,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error loading dashboard",
    });
  }
});

module.exports = router;