const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");

const userService = require("../user/userService");

const JWT_SECRET = process.env.JWT_SECRET;
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET;

const TOKEN_EXPIRY = "1d";
const REFRESH_EXPIRY = "30d";

// ✅ Sign Up
const signUp = async (email, password, username, mobile, groupRole) => {
  const existing = await userService.getUserByEmail(email);
  if (existing) throw new Error("User already exists");

  const hashedPassword = await bcrypt.hash(password, 10);

  const confirmationCode = Math.floor(
    100000 + Math.random() * 900000
  ).toString();

  const user = {
    id: uuidv4(),
    email,
    username,
    mobile,
    password: hashedPassword,
    role: groupRole || "user",
    permissions: [],
    isVerified: false,
    confirmationCode,
    createdAt: new Date(),
  };

  await userService.saveUser(user);

  // Simulate sending confirmation code
  console.log(`[CONFIRMATION] Code sent to ${email}: ${confirmationCode}`);

  return {
    email: user.email,
    username: user.username,
    role: user.role,
    message: "Confirmation code sent",
  };
};

// ✅ Sign In
const signIn = async (email, password) => {
  const user = await userService.getUserByEmail(email);
  if (!user) throw new Error("User not found");
  if (!user.isVerified) throw new Error("User not verified");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Incorrect password");

  const token = jwt.sign(
    {
      email: user.email,
      role: user.role,
      id: user.id,
      permissions: user.permissions, // 👈 Include this
    },
    JWT_SECRET,
    { expiresIn: TOKEN_EXPIRY }
  );

  return { token, refreshToken };
};

// ✅ Confirm Account
const handleUserConfirmation = async (username, code) => {
  const user = await userService.getUserByUsername(username);
  if (!user) throw new Error("User not found");
  if (user.isVerified) throw new Error("User already verified");

  if (user.confirmationCode !== code)
    throw new Error("Invalid confirmation code");

  user.isVerified = true;
  delete user.confirmationCode;

  await userService.updateUser(user.email, user);
};

// ✅ Resend Confirmation Code
const resendConfirmationCode = async (username) => {
  const user = await userService.getUserByUsername(username);
  if (!user) throw new Error("User not found");

  const newCode = Math.floor(100000 + Math.random() * 900000).toString();
  user.confirmationCode = newCode;

  await userService.updateUser(user.email, user);

  // Simulate sending confirmation code
  console.log(`[CONFIRMATION] Resent code to ${user.email}: ${newCode}`);
};

// ✅ Global Sign Out
const globalSignOut = async (email) => {
  const user = await userService.getUserByEmail(email);
  if (!user) throw new Error("User not found");
  // If using token blacklist, add it here.
  return;
};

// ✅ Forgot Password
const forgotPassword = async (email) => {
  const user = await userService.getUserByEmail(email);
  if (!user) throw new Error("User not found");

  const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
  user.resetCode = resetCode;

  await userService.updateUser(email, user);

  console.log(`[RESET] Password reset code sent to ${email}: ${resetCode}`);
};

// ✅ Reset Password
const resetPassword = async (email, code, newPassword) => {
  const user = await userService.getUserByEmail(email);
  if (!user || user.resetCode !== code) throw new Error("Invalid reset code");

  const hashed = await bcrypt.hash(newPassword, 10);
  user.password = hashed;
  delete user.resetCode;

  await userService.updateUser(email, user);
};

// app.post("/admin/set-permissions", authorize({ allowedRoles: ["admin"] }), async (req, res) => {
//   const { email, permissions } = req.body;

//   const user = await userService.getUserByEmail(email);
//   if (!user) return res.status(404).json({ error: "User not found" });

//   user.permissions = permissions;
//   await userService.updateUser(email, user);

//   res.json({ message: "Permissions updated" });
// });

module.exports = {
  signUp,
  signIn,
  globalSignOut,
  handleUserConfirmation,
  resendConfirmationCode,
  forgotPassword,
  resetPassword,
};
