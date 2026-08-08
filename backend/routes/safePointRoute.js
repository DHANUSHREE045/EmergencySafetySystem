const express = require('express')
const router = express.Router()

const SafePoint = require('../models/SafePoint')


// Add Safe Point
router.post('/safe-point', async (req, res) => {

    try {

        const { name, type, latitude, longitude } = req.body

        const safePoint = new SafePoint({
            name,
            type,
            latitude,
            longitude
        })

        await safePoint.save()

        res.json({
            message: "Safe point added successfully"
        })

    } catch (error) {

        console.error(error)

        res.status(500).json({
            message: "Error adding safe point"
        })

    }

})


// Get Nearby Safe Points
router.get('/nearby-safe-points', async (req, res) => {

    try {

        const { latitude, longitude } = req.query

        const safePoints = await SafePoint.find()

        res.json({
            message: "Nearby safe points",
            data: safePoints
        })

    } catch (error) {

        console.error(error)

        res.status(500).json({
            message: "Error finding safe points"
        })

    }

})

module.exports = router