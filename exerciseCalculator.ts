export interface Result {
    totalDays: number;
    trainingDays: number;
    target: number;
    average: number;
    success: boolean;
    rating: number;
    description: string;
}

export function calculateExercises(hours: number[], target: number): Result {
    const totalDays = hours.length;
    const trainingDays = hours.filter(h => h > 0).length;
    const average = hours.reduce((a, b) => a + b, 0) / totalDays;
    const success = average >= target;

    let rating: number;
    let description: string;

    if (average >= target) {
        rating = 3;
        description = "Target met! Beer earned!";
    } else if (average >= target * 0.8) {
        rating = 2;
        description = "Nice work, I guess... Do better next time tho mate!";
    } else {
        rating = 1;
        description = "Do you even try?.. You need to do better!";
    }

    return {
        totalDays,
        trainingDays,
        target,
        average,
        success,
        rating,
        description
    };
}

if (require.main === module) {
    try {
        const args = process.argv.slice(2);

        if (args.length < 2) {
            throw new Error("Please provide a target and at least one day of exercise hours.");
        }

        const target = Number(args[0]);
        const hours = args.slice(1).map(a => {
            if (isNaN(Number(a))) {
                throw new Error("All hours must be valid numbers.");
            }
            return Number(a);
        });

        if (isNaN(target)) {
            throw new Error("Target must be a valid number.");
        }
        
        console.log(calculateExercises(hours, target));
    } catch (error: unknown) {
        let errorMsg = "Something went wrong.";
        if (error instanceof Error) {
            errorMsg += ` Error: ${error.message}`;
        }
        console.error(errorMsg);
    }
}
