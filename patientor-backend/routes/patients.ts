import express from 'express';
import { v4 as uuidv4 } from "uuid";
import patients from '../data/patientsData';
import { Patient, NewPatient, Gender } from '../types/patient';

const router = express.Router();

const isGender = (param: unknown): param is Gender => {
    return typeof param === "string" && Object.values(Gender).includes(param as Gender);
};

const isNewPatient = (obj: unknown): obj is NewPatient => {
    if (typeof obj !== "object" || obj === null) {
    return false;
  }

  const patient = obj as {
    name?: unknown;
    dateOfBirth?: unknown;
    ssn?: unknown;
    gender?: unknown;
    occupation?: unknown;
  };

  return (
    typeof patient.name === "string" &&
    typeof patient.dateOfBirth === "string" &&
    typeof patient.ssn === "string" &&
    isGender(patient.gender) &&
    typeof patient.occupation === "string"
  );
};

router.get("/", (_req, res) => {
  res.json(patients);
});

// Add new patient
router.post("/", (req, res) => {
  if (!isNewPatient(req.body)) {
    return res.status(400).send({ error: "Invalid patient data" });
  };

  const newPatient: Patient = {
    id: uuidv4(),
    ...req.body
  };

  patients.push(newPatient);
  return res.json(newPatient);
});

export default router;