const mongoose = require('mongoose')

const alertSchema = new mongoose.Schema({

    userId: {
        type: String,
        required: true
    },

    latitude: {
        type: Number,
        required: true
    },

    longitude: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ['Pending', 'In Progress', 'Resolved', 'False Alert'],
        default: 'Pending'
    },

    assignedResponder: {
        type: String,
        default: null
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

})

module.exports = mongoose.model('Alert', alertSchema)