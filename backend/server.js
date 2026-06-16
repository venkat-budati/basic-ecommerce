import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { PORT, MONGODB_URI } from "./src/config/appConfig.js";
import userRoutes from "./src/routes/userRoutes.js";
import serviceRoutes from "./src/routes/serviceRoutes.js";
import orderRoutes from "./src/routes/orderRoutes.js";
import { seedDefaultServices } from "./src/services/serviceService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Simple E-commerce API is running"
  });
});

app.use("/api/users", userRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/orders", orderRoutes);

mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    console.log("Connected to MongoDB successfully");
    await seedDefaultServices();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err);
    process.exit(1);
  });

