import {
  createCarRepository,
  deleteCarRepository,
  getAllCarsRepository,
  getCarByIdRepository,
  updateCarRepository,
} from "../repositories/cars.repository";

export const getAllCarsService = async () => {
  const cars = await getAllCarsRepository();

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
  make?: string,
  model?: string,
  year?: number,
  price?: number,
) => {
  const updatedCar = await updateCarRepository(carId, make, model, year, price);

  return updatedCar;
};

export const deleteCarService = async (carId: number) => {
  const deletedCar = await deleteCarRepository(carId);

  return deletedCar;
};
