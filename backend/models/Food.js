const mongoose = require('mongoose');

const FoodSchema = new mongoose.Schema({
    foodName: {
        type: String,
        required: true
    },
    quantity: {
        type: String, // ఉదాహరణకు: "3 Packets" లేదా "For 2 People"
        required: true
    },
    location: {
        type: String, // ఉదాహరణకు: "Hostel Block A, Room 302" లేదా "Canteen"
        required: true
    },
    postedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Food', FoodSchema);