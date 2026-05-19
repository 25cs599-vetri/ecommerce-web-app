const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/ecommerce")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

const Product = require("./models/Product");

app.get("/products", async (req, res) => {

    const products = await Product.find();

    res.json(products);
});

app.post("/products", async (req, res) => {

    const newProduct = new Product({
        name: req.body.name,
        price: req.body.price
    });

    await newProduct.save();

    res.json(newProduct);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});