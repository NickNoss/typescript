import express, { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from "uuid";
import patients from '../data/patientsData';
import { Patient, Gender } from '../types/patient';
import { z } from 'zod';

const router = express.Router();

const newPatientSchema = z.object({
    name: z.string(),
    dateOfBirth: z.string(),
    ssn: z.string(),
    gender: z.enum(Gender),
    occupation: z.string()
});

export type NewPatient = z.infer<typeof newPatientSchema>;

const newPatientParser = (
  req: Request<unknown, unknown, unknown>,
  _res: Response,
  next: NextFunction
) => {
  try {
    newPatientSchema.parse(req.body);
    next();
  } catch (error: unknown) {
    next(error);
  }
};

const errorMiddleware = (
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof z.ZodError) {
    res.status(400).send({ error: error.issues });
  } else {
    next(error);
  }
};

router.get("/", (_req, res) => {
  res.json(patients);
});

router.get("/:id", (req, res) => {
   const patient = patients.find(p => p.id === req.params.id);

   if (!patient) {
    return res.status(404).send({ error: "Patient not found"});
   }

   return res.json(patient);
});

router.post(
  '/',
  newPatientParser,
  (req: Request<unknown, unknown, NewPatient>, res: Response<Patient>) => {
    const newPatient: Patient = {
      id: uuidv4(),
      ...req.body,
      entries: []
    };

    patients.push(newPatient);
    res.json(newPatient);
  }
);

router.use(errorMiddleware);
export default router;