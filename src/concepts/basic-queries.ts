import { pool } from "../db/db";

export const createUsersTable = async () => {
  const queryText = `
        CREATE TABLE IF NOT EXISTS users (
        id BIGSERIAL NOT NULL PRIMARY KEY,
        username VARCHAR(50) NOT NULL UNIQUE,
        email VARCHAR(150) NOT NULL UNIQUE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        )`;

  try {
    await pool.query(queryText);
    console.log("Users table created successfully");
  } catch (error) {
    console.error(`Error creating users table: ${error}`);
    throw error;
  }
};

export const createCarsTable = async () => {
  const queryText = `
        CREATE TABLE IF NOT EXISTS cars (
        id BIGSERIAL NOT NULL PRIMARY KEY,
        make VARCHAR(100) NOT NULL,
        model VARCHAR(150) NOT NULL,
        year INT NOT NULL,
        price NUMERIC(19, 2) NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        )`;

  try {
    await pool.query(queryText);
    console.log("Cars table created successfully");
  } catch (error) {
    console.error(`Error creating cars table: ${error}`);
    throw error;
  }
};

export const createPersonsTable = async () => {
  const queryText = `
        CREATE TABLE IF NOT EXISTS persons (
        id BIGSERIAL NOT NULL PRIMARY KEY,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        gender VARCHAR(7) NOT NULL CHECK (gender = 'Male' OR gender = 'Female'),
        email VARCHAR(150),
        car_id BIGINT REFERENCES cars(id) UNIQUE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        )`;

  try {
    await pool.query(queryText);
    console.log("Persons table created successfully");
  } catch (error) {
    console.error(`Error creating persons table: ${error}`);
    throw error;
  }
};
