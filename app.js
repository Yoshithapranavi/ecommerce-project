const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const path = require("path");
const authRoutes = require("./routes/authRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");

require("dotenv").config();

const Product = require("./models/Product");
const productRoutes = require("./routes/productRoutes");

const app = express();


// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// Session
app.use(
    session({
        secret: "ecommerceSecret",
        resave: false,
        saveUninitialized: false,
    })
);


// EJS Setup
app.set("view engine", "ejs");


// Public Folder
app.use(express.static(path.join(__dirname, "public")));


// MongoDB Connection
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));


// Routes
app.use("/products", productRoutes);
app.use("/auth", authRoutes);
app.use("/cart", cartRoutes);
app.use("/orders", orderRoutes);


// Home Route
app.get("/", async (req, res) => {
    try {
        const products = await Product.find();

        res.render("home", { products });
    } catch (error) {
        console.log(error);
    }
});


// Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});