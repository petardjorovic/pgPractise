import express from "express";
import {
  createCar,
  deleteCar,
  getCar,
  getCars,
  updateCar,
} from "../controllers/cars.controller";

const router = express.Router();

// prefix /api/cars
router.get("/", getCars);
router.get("/:id", getCar);
router.post("/", createCar);
router.put("/:id", updateCar);
router.delete("/:id", deleteCar);

export default router;
