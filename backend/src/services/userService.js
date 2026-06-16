import mongoose from "mongoose";
import User from "../models/User.js";

export const createUser = async ({ name, email }) => {
  const user = new User({ name, email });
  await user.save();
  return user;
};

export const getAllUsers = async () => {
  return User.find();
};

export const getUserById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  return User.findById(id);
};

export const deleteUser = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  return User.findByIdAndDelete(id);
};

export const updateUser = async (id, updateData) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  return User.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
};

