import { useState } from "react";
import type { Question } from "../types/Questions";
import { calculateScore } from "../utils/calculateScore";

type UseQuizReturn = {
    currentQuestionIndex: number;
    selectedAnswer: number | null;
    isLastQuestion: boolean;
    currentQuestion: Question;
    selectAnswer: (index: number) => void;
    nextQuestion: () => { correctAnswers: number; wrongAnswers: number; percentage: number } | null;
};

function useQuiz(questions: Question[]): UseQuizReturn {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [correctCount, setCorrectCount] = useState(0);

    const currentQuestion = questions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === questions.length - 1;

    function selectAnswer(index: number) {
        setSelectedAnswer(index);
    }

    function nextQuestion() {
        if (selectedAnswer === null) {
            return null;
        }

        let updatedCorrectCount = correctCount;

        if (selectedAnswer === currentQuestion.correctAnswer) {
            updatedCorrectCount = correctCount + 1;
            setCorrectCount(updatedCorrectCount);
        }

        if (isLastQuestion) {
            return calculateScore(questions.length, updatedCorrectCount);
        }

        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        return null;
    }

    return {
        currentQuestionIndex,
        selectedAnswer,
        isLastQuestion,
        currentQuestion,
        selectAnswer,
        nextQuestion,
    };
}

export default useQuiz;
