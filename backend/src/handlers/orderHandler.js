import {
  createOrder,
  deleteOrder,
  getAllOrders,
  getOrderById,
  getOrdersByUserId
} from "../services/orderService.js";

export const createOrderHandler = async (req, res) => {
  try {
    const { userId, serviceId, quantity } = req.body;

    if (!userId || !serviceId || !quantity) {
      return res.status(400).json({
        success: false,
        message: "User id, service id, and quantity are required"
      });
    }

    const result = await createOrder({ userId, serviceId, quantity });

    if (result.error) {
      return res.status(404).json({
        success: false,
        message: result.error
      });
    }

    return res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: result.order
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllOrdersHandler = async (req, res) => {
  try {
    const orders = await getAllOrders();

    return res.status(200).json({
      success: true,
      data: orders
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getOrderByIdHandler = async (req, res) => {
  try {
    const order = await getOrderById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteOrderHandler = async (req, res) => {
  try {
    const deletedOrder = await deleteOrder(req.params.id);

    if (!deletedOrder) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order deleted successfully",
      data: deletedOrder
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getOrdersByUserIdHandler = async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await getOrdersByUserId(userId);
    return res.status(200).json({
      success: true,
      data: orders
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

