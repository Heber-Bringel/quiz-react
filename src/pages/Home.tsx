import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Quiz } from "../types/Quiz";
import { getQuizzes } from "../services/localStorage/quizStorage";
import Container from "../components/ui/Container/Container";
import Card from "../components/ui/Card/Card";
import Button from "../components/ui/Button/Button";
import logo from "../assets/logo-quiz.png";
import "./Home.css";

function Home() {
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        const storedQuizzes = getQuizzes();
        setQuizzes(storedQuizzes);
    }, []);

    function handleSelectQuiz(id: string) {
        navigate(`/quiz/${id}`);
    }

    function handleGoToAdmin() {
        navigate("/admin");
    }

    return (
        <Container>
            <div className="home-page">
                <div className="home-header">
                    <img src={logo} alt="Logo Quiz" className="home-logo" />
                    <h1>Quiz App</h1>
                    <p>Teste seus conhecimentos respondendo quizzes criados dinamicamente!</p>
                    <div className="home-actions">
                        <Button onClick={handleGoToAdmin} variant="secondary">
                            Criar Quiz
                        </Button>
                    </div>
                </div>

                <div className="home-quiz-list">
                    <h2>Quizzes Disponíveis</h2>

                    {quizzes.length === 0 ? (
                        <p className="home-empty">
                            Nenhum quiz disponível. Crie o primeiro no painel Admin!
                        </p>
                    ) : (
                        quizzes.map((quiz) => (
                            <Card
                                key={quiz.id}
                                onClick={() => handleSelectQuiz(quiz.id)}
                            >
                                <h3 className="home-quiz-card-title">{quiz.title}</h3>
                                <p className="home-quiz-card-description">{quiz.description}</p>
                                <span className="home-quiz-card-info">
                                    {quiz.questions.length} pergunta{quiz.questions.length !== 1 ? "s" : ""}
                                </span>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </Container>
    );
}

export default Home;