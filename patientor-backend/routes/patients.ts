import express from 'express';
import { v4 as uuidv4 } from "uuid";
import patients from '../data/patientsData';
import { Patient, NewPatient } from '../types/patient';

const router = express.Router();

router.get("/", (_req, res) => {
  res.json(patients);
});

// Add new patient
router.post("/", (req, res) => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const body: NewPatient = req.body;

  if (!body.name || !body.dateOfBirth || !body.ssn || !body.gender || !body.occupation) {
    return res.status(400).send({ error: "Missing required fields" });
  }

  const newPatient: Patient = {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    id: uuidv4(),
    ...body
  };

  patients.push(newPatient);
  return res.json(newPatient);
});

export default router;