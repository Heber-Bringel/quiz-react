import ProgressBar from "../ProgressBar/ProgressBar";
import "./QuizHeader.css";

type QuizHeaderProps = {
    title: string;
    currentQuestion: number;
    totalQuestions: number;
};

function QuizHeader({ title, currentQuestion, totalQuestions }: QuizHeaderProps) {
    return (
        <div className="quiz-header">
            <h2 className="quiz-header-title">{title}</h2>
            <span className="quiz-header-info">
                Pergunta {currentQuestion} de {totalQuestions}
            </span>
            <ProgressBar current={currentQuestion} total={totalQuestions} />
        </div>
    );
}

export default QuizHeader;
