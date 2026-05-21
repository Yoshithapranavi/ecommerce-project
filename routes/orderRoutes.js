const express = require("express");

const router = express.Router();

const Order = require("../models/Order");


// CHECKOUT
router.get("/checkout", async (req, res) => {

    const cart = req.session.cart || [];

    if (cart.length === 0) {
        return res.send("Cart is empty");
    }

    let total = 0;

    cart.forEach(product => {
        total += product.price;
    });

    const userEmail = req.session.user?.email || "guest@gmail.com";

    await Order.create({
        userEmail,
        products: cart,
        totalPrice: total,
    });

    req.session.cart = [];

    res.send("Order Placed Successfully");
});


// VIEW ORDERS
router.get("/", async (req, res) => {

    const userEmail = req.session.user?.email;

    const orders = await Order.find({ userEmail });

    res.render("orders", { orders });
});

module.exports = router;