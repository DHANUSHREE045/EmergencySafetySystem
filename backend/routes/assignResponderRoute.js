const express = require('express')
const router = express.Router()

const Alert = require('../models/Alert')
const Responder = require('../models/Responder')

// Assign responder to an alert
router.put('/alert/:alertId/assign/:responderId', async (req, res) => {

    try {

        const { alertId, responderId } = req.params

        const responder = await Responder.findById(responderId)

        if (!responder) {
            return res.status(404).json({
                message: 'Responder not found'
            })
        }

        const alert = await Alert.findByIdAndUpdate(
            alertId,
            {
                assignedResponder: responder.name,
                status: 'In Progress'
            },
            { new: true }
        )

        if (!alert) {
            return res.status(404).json({
                message: 'Alert not found'
            })
        }

        res.json({
            message: 'Responder assigned successfully',
            alert
        })

    } catch (error) {

        console.error(error)

        res.status(500).json({
            message: 'Error assigning responder'
        })

    }

})

module.exports = router