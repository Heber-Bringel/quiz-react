type ScoreResult = {
    correctAnswers: number;
    wrongAnswers: number;
    percentage: number;
};

export function calculateScore(totalQuestions: number, correctAnswers: number): ScoreResult {
    const wrongAnswers = totalQuestions - correctAnswers;
    const percentage = totalQuestions > 0
        ? Math.round((correctAnswers / totalQuestions) * 100)
        : 0;

    return {
        correctAnswers,
        wrongAnswers,
        percentage,
    };
}
