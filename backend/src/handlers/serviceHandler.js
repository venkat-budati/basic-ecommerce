import {
  createService,
  deleteService,
  getAllServices,
  getServiceById,
  updateService
} from "../services/serviceService.js";

export const createServiceHandler = async (req, res) => {
  try {
    const { title, description, price } = req.body;

    if (!title || !description || price === undefined) {
      return res.status(400).json({
        success: false,
        message: "Title, description, and price are required"
      });
    }

    const service = await createService({ title, description, price });

    return res.status(201).json({
      success: true,
      message: "Service created successfully",
      data: service
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllServicesHandler = async (req, res) => {
  try {
    const services = await getAllServices();

    return res.status(200).json({
      success: true,
      data: services
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getServiceByIdHandler = async (req, res) => {
  try {
    const service = await getServiceById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: service
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateServiceHandler = async (req, res) => {
  try {
    const service = await updateService(req.params.id, req.body);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Service updated successfully",
      data: service
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteServiceHandler = async (req, res) => {
  try {
    const deletedService = await deleteService(req.params.id);

    if (!deletedService) {
      return res.status(404).json({
        success: false,
        message: "Service not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Service deleted successfully",
      data: deletedService
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
