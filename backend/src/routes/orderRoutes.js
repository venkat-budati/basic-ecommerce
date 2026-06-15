import express from "express";
import {
  createOrderHandler,
  deleteOrderHandler,
  getAllOrdersHandler,
  getOrderByIdHandler
} from "../handlers/orderHandler.js";

const router = express.Router();

router.post("/", createOrderHandler);
router.get("/", getAllOrdersHandler);
router.get("/:id", getOrderByIdHandler);
router.delete("/:id", deleteOrderHandler);

export default router;
