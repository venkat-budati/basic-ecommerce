import express from "express";
import {
  createOrderHandler,
  deleteOrderHandler,
  getAllOrdersHandler,
  getOrderByIdHandler,
  getOrdersByUserIdHandler
} from "../handlers/orderHandler.js";

const router = express.Router();

router.post("/", createOrderHandler);
router.get("/", getAllOrdersHandler);
router.get("/:id", getOrderByIdHandler);
router.get("/user/:userId", getOrdersByUserIdHandler);
router.delete("/:id", deleteOrderHandler);

export default router;
