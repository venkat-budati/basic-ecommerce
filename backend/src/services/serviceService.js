import mongoose from "mongoose";
import Service from "../models/Service.js";

export const seedDefaultServices = async () => {
  const count = await Service.countDocuments();
  if (count === 0) {
    console.log("Seeding default services...");
    await Service.insertMany([
      {
        title: "Website Development",
        description: "Build a responsive website for a business.",
        price: 5000
      },
      {
        title: "Logo Design",
        description: "Create a simple logo for a brand.",
        price: 1500
      }
    ]);
  }
};

export const createService = async ({ title, description, price }) => {
  const service = new Service({
    title,
    description,
    price: Number(price)
  });
  await service.save();
  return service;
};

export const getAllServices = async () => {
  return Service.find();
};

export const getServiceById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  return Service.findById(id);
};

export const updateService = async (id, data) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  
  const updateData = {};
  if (data.title !== undefined) updateData.title = data.title;
  if (data.description !== undefined) updateData.description = data.description;
  if (data.price !== undefined) updateData.price = Number(data.price);

  return Service.findByIdAndUpdate(id, updateData, { new: true });
};

export const deleteService = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  return Service.findByIdAndDelete(id);
};
