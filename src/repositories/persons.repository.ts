import { pool } from "../db/db";

export const getPersonsRepository = async (
  page: number,
  limit: number,
  search?: string,
) => {
  const offset = (page - 1) * limit;

  let query = `SELECT * FROM persons
               LEFT JOIN cars ON persons.car_id = cars.id`;
  const values: (string | number)[] = [];

  if (search) {
    query += ` WHERE name ILIKE $1`;
    values.push(`%${search}%`);
    query += ` ORDER BY persons.id LIMIT $2 OFFSET $3`;
    values.push(limit, offset);
  } else {
    query += ` ORDER BY persons.id LIMIT $1 OFFSET $2`;
    values.push(limit, offset);
  }

  const persons = await pool.query(query, values);

  return persons.rows;
};

export const getPersonRepository = async (id: number) => {
  const query = `
        SELECT * FROM persons
        JOIN cars ON persons.car_id = cars.id
        WHERE persons.id = $1
    `;

  const person = await pool.query(query, [id]);

  return person.rows[0];
};

export const createPersonRepository = async (
  first_name: string,
  last_name: string,
  gender: string,
  car_id: number,
  email?: string,
) => {
  const query = `
        INSERT INTO persons (first_name, last_name, gender, email, car_id)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *;
    `;

  const createdPerson = await pool.query(query, [
    first_name,
    last_name,
    gender,
    email,
    car_id,
  ]);

  return createdPerson.rows[0];
};
