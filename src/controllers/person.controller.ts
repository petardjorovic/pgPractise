import { Request, Response } from "express";
import {
  createPersonService,
  getPersonService,
  getPersonsService,
} from "../services/persons.service";

export const getPersons = async (req: Request, res: Response) => {
  const { page = 1, limit = 10, search } = req.query;

  const persons = await getPersonsService(
    Number(page),
    Number(limit),
    search ? String(search) : undefined,
  );

  return res.status(200).json({
    status: "ok",
    data: persons,
    page: Number(page),
    limit: Number(limit),
  });
};

export const getPerson = async (req: Request, res: Response) => {
  const { id } = req.params;

  const person = await getPersonService(Number(id));

  return res.status(200).json({
    status: "ok",
    data: person,
  });
};

export const createPerson = async (req: Request, res: Response) => {
  const { first_name, last_name, gender, email, car_id } = req.body;

  const createdCar = await createPersonService(
    first_name,
    last_name,
    gender,
    Number(car_id),
    email,
  );

  return res.status(201).json({
    status: "ok",
    data: createdCar,
  });
};

export const updatePerson = async (req: Request, res: Response) => {};

export const deletePerson = async (req: Request, res: Response) => {};
