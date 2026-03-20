import { pool } from "../db/db";

export const getAllCarsRepository = async (
  page: number,
  limit: number,
  search?: string,
) => {
  let queryText: string;
  const offset = (page - 1) * limit;
  const searchTerm = search ? `%${search.trim()}%` : null;
  if (!searchTerm) {
    queryText = `
    SELECT * FROM cars
    ORDER BY id
    LIMIT $2
    OFFSET $1;
    `;

    const cars = await pool.query(queryText, [offset, limit]);
    return cars.rows;
  } else {
    queryText = `
    SELECT * FROM cars
    WHERE make ILIKE $3 OR model ILIKE $3
    ORDER BY id
    LIMIT $2
    OFFSET $1;
    `;
    const cars = await pool.query(queryText, [offset, limit, search]);
    return cars.rows;
  }
};

export const getCarByIdRepository = async (carId: number) => {
  const queryText = `
        SELECT * FROM cars
        WHERE id = $1;
  `;

  const car = await pool.query(queryText, [carId]);

  return car.rows[0];
};

export const createCarRepository = async (
  make: string,
  model: string,
  year: number,
  price: number,
) => {
  const queryText = `
    INSERT INTO cars (make, model, year, price)
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;

  const result = await pool.query(queryText, [make, model, year, price]);

  return result.rows[0];
};

export const updateCarRepository = async (
  carId: number,
  make: string,
  model: string,
  year: number,
  price: number,
) => {
  const queryText = `
    UPDATE cars
    SET make = $2, model = $3, year = $4, price = $5
    WHERE id = $1
    RETURNING *;
  `;

  const updatedCar = await pool.query(queryText, [
    carId,
    make,
    model,
    year,
    price,
  ]);

  return updatedCar.rows[0];
};

export const deleteCarRepository = async (carId: number) => {
  const queryText = `
    DELETE FROM cars
    WHERE id = $1
    RETURNING *;
  `;
  const deletedCar = await pool.query(queryText, [carId]);

  return deletedCar.rows[0];
};
