import {
  createCarRepository,
  deleteCarRepository,
  getAllCarsRepository,
  getCarByIdRepository,
  updateCarRepository,
} from "../repositories/cars.repository";

export const getAllCarsService = async (
  page: number = 1,
  limit: number = 3,
  search?: string,
) => {
  const cars = await getAllCarsRepository(page, limit, search);

  return cars;
};

export const getCarService = async (carId: number) => {
  const car = await getCarByIdRepository(carId);

  return car;
};

export const createCarService = async (
  make: string,
  model: string,
  year: number,
  price: number,
) => {
  const newCar = await createCarRepository(make, model, year, price);

  return newCar;
};

export const updateCarService = async (
  carId: number,
  make: string,
  model: string,
  year: number,
  price: number,
) => {
  const updatedCar = await updateCarRepository(carId, make, model, year, price);

  return updatedCar;
};

export const deleteCarService = async (carId: number) => {
  const deletedCar = await deleteCarRepository(carId);

  return deletedCar;
};
