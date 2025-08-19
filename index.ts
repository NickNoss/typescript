import express, { Request, Response } from 'express';
import { calculateBmi } from './bmiCalculator';
import { calculateExercises, Result } from './exerciseCalculator';

const app = express();
const PORT = 3003;

app.use(express.json());

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack!');
});

app.get('/bmi', (req, res) => {
    const height = Number(req.query.height);
    const weight = Number(req.query.weight);

    if (!req.query.height || !req.query.weight || isNaN(height) || isNaN(weight)) {
        return res.status(400).send({ error: "malformatted parameters" });
    }

    const bmi = calculateBmi(height, weight);
    return res.json({
        weight,
        height,
        bmi
    });
});

app.post('/exercises', (req: Request, res: Response) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const { exercises, target } = req.body;

    if (!exercises || target === undefined) {
        return res.status(400).json({error: "parameters missing"});
    }

    if (!Array.isArray(exercises) || exercises.some((h: unknown) => isNaN(Number(h))) || isNaN(Number(target))) {
        return res.status(400).json({error: "malformatted parameters"});
    }

    const result: Result = calculateExercises(
        exercises.map(Number),
        Number(target)
    );

    return res.json(result);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});