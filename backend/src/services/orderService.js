import mongoose from "mongoose";
import Order from "../models/Order.js";
import { getUserById } from "./userService.js";
import { getServiceById } from "./serviceService.js";

export const createOrder = async ({ userId, serviceId, quantity }) => {
  const user = await getUserById(userId);
  const service = await getServiceById(serviceId);

  if (!user) {
    return { error: "User not found" };
  }

  if (!service) {
    return { error: "Service not found" };
  }

  const orderQuantity = Number(quantity);
  const order = new Order({
    userId: user._id,
    serviceId: service._id,
    quantity: orderQuantity,
    totalPrice: service.price * orderQuantity
  });

  await order.save();
  return { order };
};

export const getAllOrders = async () => {
  return Order.find();
};

export const getOrderById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  return Order.findById(id);
};

export const deleteOrder = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  return Order.findByIdAndDelete(id);
};

export const getOrdersByUserId = async (userId) => {
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return [];
  }
  return Order.find({ userId });
};

