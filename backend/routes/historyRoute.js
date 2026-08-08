const express = require('express')
const router = express.Router()

const Alert = require('../models/Alert')

// Get all alerts
router.get('/alerts', async (req, res) => {

    try {

        const alerts = await Alert.find()
            .sort({ createdAt: -1 })

        res.json({
            totalAlerts: alerts.length,
            alerts
        })

    } catch (error) {

        console.error(error)

        res.status(500).json({
            message: "Error fetching alerts"
        })
    }

})

module.exports = router