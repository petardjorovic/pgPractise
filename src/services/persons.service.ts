import {
  createPersonRepository,
  getPersonRepository,
  getPersonsRepository,
} from "../repositories/persons.repository";

export const getPersonsService = async (
  page: number,
  limit: number,
  search?: string,
) => {
  const persons = await getPersonsRepository(page, limit, search);
  return persons;
};

export const getPersonService = async (id: number) => {
  const person = await getPersonRepository(id);
  return person;
};

export const createPersonService = async (
  first_name: string,
  last_name: string,
  gender: string,
  car_id: number,
  email?: string,
) => {
  const createdPerson = await createPersonRepository(
    first_name,
    last_name,
    gender,
    car_id,
    email,
  );

  return createdPerson;
};

export const updatePersonService = async (id: number) => {};

export const deletePersonService = async (id: number) => {};
