const express = require("express");

const router = express.Router();

const OrderController = require("../app/controller/orders.controller");
const AuthMiddleware = require("../app/middleware/auth.middleware");

router.get("/home/cart", AuthMiddleware, OrderController.ordered_data);
router.post("/order", AuthMiddleware, OrderController.store);
router.post("/add-to-cart", AuthMiddleware, OrderController.add_to_cart);
router.post('/remove-from-cart', AuthMiddleware, OrderController.remove_from_cart);
router.post('/decrease-from-cart', AuthMiddleware, OrderController.decrease_from_cart);

module.exports = router;
