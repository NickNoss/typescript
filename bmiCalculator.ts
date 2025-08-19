export function calculateBmi(height: number, weight: number): string {
    const heightToMeters = height / 100;
    const bmi = weight / (heightToMeters * heightToMeters);

    if (bmi < 18.5) {
        return "Underweight";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        return "Normal range";
    } else if (bmi >= 25 && bmi < 29.9) {
        return "Overweight";
    } else {
        return "Obese";
    }
}

if (require.main === module) {
    try {
        const args = process.argv.slice(2);

        if (args.length !== 2) {
            throw new Error("Please provide exactly two arguments: height in cm and weight in kg.");
        }

        const height = Number(args[0]);
        const weight = Number(args[1]);

        if (isNaN(height) || isNaN(weight)) {
            throw new Error("Both height and weight must be valid numbers.");
        }

        console.log(calculateBmi(height, weight));
    } catch (error: unknown) {
        let errorMsg = "Something went wrong.";
        if (error instanceof Error) {
            errorMsg += ` Error: ${error.message}`;
        }
        console.error(errorMsg);
    }
}