import express from "express";
import {
  createCar,
  deleteCar,
  getCar,
  getCars,
  updateCar,
} from "../controllers/cars.controller";

const router = express.Router();

// prefix /api

router.get("/cars", getCars);
router.get("/cars/:id", getCar);
router.post("/cars", createCar);
router.patch("/cars/:id", updateCar);
router.delete("/cars/:id", deleteCar);

export default router;
