const express = require("express");
const router = express.Router();

const Responder = require("../models/Responder");

//
// Get all responders
//
router.get("/responders", async (req, res) => {
  try {
    const responders = await Responder.find().sort({ createdAt: -1 });

    res.json(responders);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error fetching responders",
    });
  }
});

//
// Register responder
//
router.post("/responders", async (req, res) => {
  try {
    const {
      name,
      phone,
      type,
      latitude,
      longitude,
      status,
    } = req.body;

    const responder = new Responder({
      name,
      phone,
      type,
      latitude,
      longitude,
      status,
    });

    await responder.save();

    res.status(201).json(responder);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error registering responder",
    });
  }
});

//
// Update responder status
//
router.put("/responders/:id/status", async (req, res) => {
  try {
    const responder = await Responder.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
      },
      {
        new: true,
      }
    );

    if (!responder) {
      return res.status(404).json({
        message: "Responder not found",
      });
    }

    res.json(responder);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error updating responder",
    });
  }
});

//
// Delete responder
//
router.delete("/responders/:id", async (req, res) => {
  try {
    await Responder.findByIdAndDelete(req.params.id);

    res.json({
      message: "Responder deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error deleting responder",
    });
  }
});

module.exports = router;