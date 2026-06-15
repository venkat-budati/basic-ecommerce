const services = [
  {
    id: 1,
    title: "Website Development",
    description: "Build a responsive website for a business.",
    price: 5000
  },
  {
    id: 2,
    title: "Logo Design",
    description: "Create a simple logo for a brand.",
    price: 1500
  }
];

let nextServiceId = 3;

export const createService = async ({ title, description, price }) => {
  const service = {
    id: nextServiceId,
    title,
    description,
    price: Number(price)
  };

  nextServiceId += 1;
  services.push(service);
  return service;
};

export const getAllServices = async () => {
  return services;
};

export const getServiceById = async (id) => {
  return services.find((service) => service.id === Number(id));
};

export const updateService = async (id, data) => {
  const service = await getServiceById(id);

  if (!service) {
    return null;
  }

  service.title = data.title ?? service.title;
  service.description = data.description ?? service.description;
  service.price = data.price !== undefined ? Number(data.price) : service.price;

  return service;
};

export const deleteService = async (id) => {
  const serviceIndex = services.findIndex((service) => service.id === Number(id));

  if (serviceIndex === -1) {
    return null;
  }

  const deletedServices = services.splice(serviceIndex, 1);
  return deletedServices[0];
};
