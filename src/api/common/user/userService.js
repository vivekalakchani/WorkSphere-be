const User = require("./userModel");

const getUserByEmail = async (email) => {
  return await User.findOne({ email });
};

const getUserByUsername = async (username) => {
  return await User.findOne({ username });
};

const saveUser = async (userData) => {
  const user = new User(userData);
  return await user.save();
};

const updateUser = async (email, updateFields) => {
  return await User.findOneAndUpdate(
    { email },
    { $set: updateFields },
    { new: true }
  );
};

const getAllUsers = async () => {
  return await User.find({});
};

const deleteUser = async (email) => {
  return await User.findOneAndDelete({ email });
};

module.exports = {
  getUserByEmail,
  getUserByUsername,
  saveUser,
  updateUser,
  getAllUsers,
  deleteUser,
};
