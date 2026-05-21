const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

    userEmail: {
        type: String,
        required: true,
    },

    products: {
        type: Array,
        required: true,
    },

    totalPrice: {
        type: Number,
        required: true,
    },

    status: {
        type: String,
        default: "Placed",
    },

});

module.exports = mongoose.model("Order", orderSchema);