import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { Quiz as QuizType } from "../types/Quiz";
import { getQuizById } from "../services/localStorage/quizStorage";
import { calculateScore } from "../utils/calculateScore";
import Container from "../components/ui/Container/Container";
import Card from "../components/ui/Card/Card";
import Button from "../components/ui/Button/Button";
import QuizHeader from "../components/quiz/QuizHeader/QuizHeader";
import QuestionCard from "../components/quiz/QuestionCard/QuestionCard";
import "./Quiz.css";

function Quiz() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [quiz, setQuiz] = useState<QuizType | null>(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [correctCount, setCorrectCount] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            const found = getQuizById(id);
            setQuiz(found || null);
        }
        setLoading(false);
    }, [id]);

    function handleSelectAnswer(index: number) {
        setSelectedAnswer(index);
    }

    function handleNextQuestion() {
        if (selectedAnswer === null) {
            alert("Selecione uma alternativa.");
            return;
        }

        const currentQuestion = quiz!.questions[currentQuestionIndex];
        let updatedCorrectCount = correctCount;

        if (selectedAnswer === currentQuestion.correctAnswer) {
            updatedCorrectCount = correctCount + 1;
            setCorrectCount(updatedCorrectCount);
        }

        const isLastQuestion = currentQuestionIndex === quiz!.questions.length - 1;

        if (isLastQuestion) {
            const score = calculateScore(quiz!.questions.length, updatedCorrectCount);

            navigate("/result", {
                state: {
                    quizId: quiz!.id,
                    quizTitle: quiz!.title,
                    correctAnswers: score.correctAnswers,
                    wrongAnswers: score.wrongAnswers,
                    percentage: score.percentage,
                },
            });
        } else {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelectedAnswer(null);
        }
    }

    if (loading) {
        return (
            <Container>
                <p className="quiz-loading">Carregando quiz...</p>
            </Container>
        );
    }

    if (!quiz) {
        return (
            <Container>
                <div className="quiz-not-found">
                    <h2>Quiz não encontrado</h2>
                    <Button onClick={() => navigate("/")}>Voltar para Home</Button>
                </div>
            </Container>
        );
    }

    const currentQuestion = quiz.questions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;

    return (
        <Container>
            <div className="quiz-page">
                <QuizHeader
                    title={quiz.title}
                    currentQuestion={currentQuestionIndex + 1}
                    totalQuestions={quiz.questions.length}
                />

                <Card>
                    <QuestionCard
                        question={currentQuestion}
                        selectedAnswer={selectedAnswer}
                        onSelectAnswer={handleSelectAnswer}
                    />
                </Card>

                <div className="quiz-page-actions">
                    <Button onClick={handleNextQuestion}>
                        {isLastQuestion ? "Finalizar" : "Próxima"}
                    </Button>
                </div>
            </div>
        </Container>
    );
}

export default Quiz;