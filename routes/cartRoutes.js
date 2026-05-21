const express = require("express");

const router = express.Router();

const Product = require("../models/Product");


// ADD TO CART
router.get("/add/:id", async (req, res) => {

    const product = await Product.findById(req.params.id);

    if (!req.session.cart) {
        req.session.cart = [];
    }

    req.session.cart.push(product);

    res.redirect("/cart");
});


// SHOW CART
router.get("/", (req, res) => {

    const cart = req.session.cart || [];

    res.render("cart", { cart });
});

module.exports = router;