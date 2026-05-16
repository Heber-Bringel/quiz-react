import { useLocation, useNavigate } from "react-router-dom";
import Container from "../components/ui/Container/Container";
import Card from "../components/ui/Card/Card";
import Button from "../components/ui/Button/Button";
import ResultCard from "../components/quiz/ResultCard/ResultCard";
import "./Result.css";

type ResultState = {
    quizId: string;
    quizTitle: string;
    correctAnswers: number;
    wrongAnswers: number;
    percentage: number;
};

function Result() {
    const location = useLocation();
    const navigate = useNavigate();
    const state = location.state as ResultState | null;

    if (!state) {
        return (
            <Container>
                <div className="result-page">
                    <h1>Nenhum resultado encontrado</h1>
                    <Button onClick={() => navigate("/")}>Voltar para Home</Button>
                </div>
            </Container>
        );
    }

    return (
        <Container>
            <div className="result-page">
                <h1 className="result-page-title">Resultado: {state.quizTitle}</h1>

                <Card>
                    <ResultCard
                        correctAnswers={state.correctAnswers}
                        wrongAnswers={state.wrongAnswers}
                        percentage={state.percentage}
                    />
                </Card>

                <div className="result-page-actions">
                    <Button onClick={() => navigate("/")} variant="primary">
                        Voltar para Home
                    </Button>
                    <Button onClick={() => navigate(`/quiz/${state.quizId}`)} variant="secondary">
                        Tentar Novamente
                    </Button>
                </div>
            </div>
        </Container>
    );
}

export default Result;