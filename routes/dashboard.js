const express = require("express");

const router = express.Router();

const DashboardController = require("../app/controller/dashboard.controller");
const AuthMiddleware = require("../app/middleware/auth.middleware");

router.get("/home", AuthMiddleware, DashboardController.viewDashboard);
router.get("/home/success", AuthMiddleware, DashboardController.viewSuccess);

module.exports = router;
