import express from 'express';
import { diagnoses } from '../data/diagnosesData';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(diagnoses);
});

export default router;
