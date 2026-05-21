const express = require("express");

const router = express.Router();

const Product = require("../models/Product");


// ADMIN PAGE
router.get("/admin", (req, res) => {

    res.render("admin");
});


// ADD PRODUCT
router.post("/add-product", async (req, res) => {

    const { name, price, description, image } = req.body;

    await Product.create({
        name,
        price,
        description,
        image,
    });

    res.redirect("/");
});


// SHOW PRODUCTS
router.get("/", async (req, res) => {

    try {

        const products = await Product.find();

        res.json(products);

    } catch (error) {

        console.log(error);
    }
});

module.exports = router;