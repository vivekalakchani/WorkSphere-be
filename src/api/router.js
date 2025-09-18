/**
 * @module router
 * @description Main API routes for the application.
 * Groups routes for authentication, courses, and registration.
 */

const express = require("express");
const authRoutes = require("./common/auth/authRouter");
const userRoutes = require("./common/user/userRouter");

const router = express.Router();

router.use("/auth", authRoutes);
// router.use("/user", userRoutes);

module.exports = router;
