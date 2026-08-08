const express = require("express");
const router = express.Router();

const EmergencyContact = require("../models/EmergencyContact");

// Get all contacts
router.get("/contacts", async (req, res) => {
  try {
    const contacts = await EmergencyContact.find().sort({
      createdAt: -1,
    });

    res.json(contacts);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

// Add contact
router.post("/contacts", async (req, res) => {
  try {
    const contact = await EmergencyContact.create(req.body);

    res.status(201).json(contact);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

// Delete contact
router.delete("/contacts/:id", async (req, res) => {
  try {
    await EmergencyContact.findByIdAndDelete(req.params.id);

    res.json({
      message: "Contact deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

console.log("Emergency Contact Routes Loaded");
module.exports = router;