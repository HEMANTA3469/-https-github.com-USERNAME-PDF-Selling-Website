const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.render("admin/dashboard");
});

router.get("/products", (req, res) => {
    res.render("admin/products");
});

router.get("/products/add", (req, res) => {
    res.render("admin/add-product");
});

router.get("/users", (req, res) => {
    res.render("admin/users");
});

router.get("/orders", (req, res) => {
    res.render("admin/orders");
});

router.get("/settings", (req, res) => {
    res.render("admin/settings");
});

module.exports = router;