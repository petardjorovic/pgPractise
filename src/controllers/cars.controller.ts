import { Request, Response } from "express";
import {
  createCarService,
  deleteCarService,
  getAllCarsService,
  getCarService,
  updateCarService,
} from "../services/cars.service";

export const getCars = async (req: Request, res: Response) => {
  const { search, page = 1, limit = 3 } = req.query;
  const cars = await getAllCarsService(
    Number(page),
    Number(limit),
    search ? String(search) : undefined,
  );

  return res.status(200).json({ status: "ok", cars });
};

export const getCar = async (req: Request, res: Response) => {
  const carId = req.params.id;

  const car = await getCarService(Number(carId));

  return res.status(200).json({ status: "ok", car });
};

export const createCar = async (req: Request, res: Response) => {
  const { make, model, year, price } = req.body;

  const newCar = await createCarService(make, model, year, price);

  return res.status(201).json({ status: "ok", car: newCar });
};

export const updateCar = async (req: Request, res: Response) => {
  const carId = req.params.id;
  const { make, model, year, price } = req.body;

  const updatedCar = await updateCarService(
    Number(carId),
    make,
    model,
    Number(year),
    Number(price),
  );

  return res.status(200).json({ status: "ok", car: updatedCar });
};

export const deleteCar = async (req: Request, res: Response) => {
  const carId = req.params.id;

  const deletedCar = await deleteCarService(Number(carId));

  return res.status(200).json({ status: "ok", deletedCar });
};
