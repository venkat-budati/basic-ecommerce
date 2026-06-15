import express from "express";
import {
  createServiceHandler,
  deleteServiceHandler,
  getAllServicesHandler,
  getServiceByIdHandler,
  updateServiceHandler
} from "../handlers/serviceHandler.js";

const router = express.Router();

router.post("/", createServiceHandler);
router.get("/", getAllServicesHandler);
router.get("/:id", getServiceByIdHandler);
router.put("/:id", updateServiceHandler);
router.delete("/:id", deleteServiceHandler);

export default router;
