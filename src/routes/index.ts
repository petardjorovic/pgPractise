import express from "express";
import carsRouter from "./cars.routes";
import personsRouter from "./persons.route";

const router = express.Router();

// prefix /api
router.use("/cars", carsRouter);
router.use("/persons", personsRouter);

export default router;
