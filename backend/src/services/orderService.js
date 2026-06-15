import { getUserById } from "./userService.js";
import { getServiceById } from "./serviceService.js";

const orders = [];
let nextOrderId = 1;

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
  const order = {
    id: nextOrderId,
    userId: Number(userId),
    serviceId: Number(serviceId),
    quantity: orderQuantity,
    totalPrice: service.price * orderQuantity
  };

  nextOrderId += 1;
  orders.push(order);
  return { order };
};

export const getAllOrders = async () => {
  return orders;
};

export const getOrderById = async (id) => {
  return orders.find((order) => order.id === Number(id));
};

export const deleteOrder = async (id) => {
  const orderIndex = orders.findIndex((order) => order.id === Number(id));

  if (orderIndex === -1) {
    return null;
  }

  const deletedOrders = orders.splice(orderIndex, 1);
  return deletedOrders[0];
};
