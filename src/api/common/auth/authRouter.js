const express = require("express");

const router = express.Router();

const Controller = require("./authController");

const middleware = require("./authMiddleware");

router.post("/signUp", Controller.signUp);

// router.post("/confirmSignUp", Controller.handleUserConfirmation);

// router.post("/resendCode", Controller.resendConfirmationCode);

// router.post("/verifyUserKyc", Controller.verifyUserKYC);

// router.post("/signIn", Controller.signIn);

// router.post("/signOut", Controller.globalSignOut);

// router.post("/forgotPassword", Controller.forgotPassword);

// router.post("/resetPassword", Controller.resetPassword);

// router.get("/notVerifiedUsers", Controller.notVerifiedUsers);

// router.get("/check-verified", middleware.isVerifyUser, (req, res) => {
//   res.status(200).json({ message: "User is verified", user: req.user });
// });

// const authorize = require("./middlewares/authorize");

// // Only "admin" can access
// app.get("/admin", authorize({ allowedRoles: ["admin"] }), (req, res) => {
//   res.send("Welcome, admin!");
// });

// // Anyone with permission `can_edit_users` can access
// app.put(
//   "/users/:id",
//   authorize({ requiredPermissions: ["can_edit_users"] }),
//   (req, res) => {
//     res.send("User edited");
//   }
// );

// // Combine role and permission
// app.delete(
//   "/posts/:id",
//   authorize({
//     allowedRoles: ["admin", "moderator"],
//     requiredPermissions: ["can_delete_posts"],
//   }),
//   (req, res) => {
//     res.send("Post deleted");
//   }
// );

module.exports = router;
