import { percentageMessage } from "../../../utils/percentageMessage";
import "./ResultCard.css";

type ResultCardProps = {
    correctAnswers: number;
    wrongAnswers: number;
    percentage: number;
};

function ResultCard({ correctAnswers, wrongAnswers, percentage }: ResultCardProps) {
    return (
        <div className="result-card">
            <p className="result-card-message">{percentageMessage(percentage)}</p>

            <div className="result-card-stats">
                <div className="result-card-stat">
                    <span className="result-card-stat-value correct">{correctAnswers}</span>
                    <span className="result-card-stat-label">Acertos</span>
                </div>

                <div className="result-card-stat">
                    <span className="result-card-stat-value wrong">{wrongAnswers}</span>
                    <span className="result-card-stat-label">Erros</span>
                </div>

                <div className="result-card-stat">
                    <span className="result-card-stat-value percentage">{percentage}%</span>
                    <span className="result-card-stat-label">Aproveitamento</span>
                </div>
            </div>
        </div>
    );
}

export default ResultCard;
