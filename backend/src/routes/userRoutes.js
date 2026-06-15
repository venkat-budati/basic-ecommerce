import express from "express";
import {
  createUserHandler,
  deleteUserHandler,
  getAllUsersHandler,
  getUserByIdHandler
} from "../handlers/userHandler.js";

const router = express.Router();

router.post("/", createUserHandler);
router.get("/", getAllUsersHandler);
router.get("/:id", getUserByIdHandler);
router.delete("/:id", deleteUserHandler);

export default router;
