import type { Quiz } from "../../types/Quiz";

const STORAGE_KEY = "@quiz_questions";

export function getQuizzes(): Quiz[] {
    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) {
        return [];
    }

    return JSON.parse(data) as Quiz[];
}

export function getQuizById(id: string): Quiz | undefined {
    const quizzes = getQuizzes();
    return quizzes.find((quiz) => quiz.id === id);
}

export function saveQuiz(quiz: Quiz): void {
    const quizzes = getQuizzes();
    quizzes.push(quiz);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quizzes));
}

export function deleteQuiz(id: string): void {
    const quizzes = getQuizzes();
    const filtered = quizzes.filter((quiz) => quiz.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}
