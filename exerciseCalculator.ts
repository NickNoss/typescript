interface Result {
    totalDays: number;
    trainingDays: number;
    target: number;
    average: number;
    success: boolean;
    rating: number;
    description: string;
}

function calculateExercises(hours: number[], target: number) {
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
    }
}

console.log(calculateExercises([3, 0, 2, 4.5, 0, 3, 1], 2))
