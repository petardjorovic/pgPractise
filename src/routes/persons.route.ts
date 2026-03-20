import express from "express";
import {
  createPerson,
  deletePerson,
  getPerson,
  getPersons,
  updatePerson,
} from "../controllers/person.controller";

const router = express.Router();

// prefix /api/persons

router.get("/", getPersons);
router.get("/:id", getPerson);
router.post("/", createPerson);
router.put("/:id", updatePerson);
router.delete("/:id", deletePerson);

export default router;
