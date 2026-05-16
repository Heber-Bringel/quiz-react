import type { Question } from "../../../types/Questions";
import AnswerOption from "../AnswerOption/AnswerOption";
import "./QuestionCard.css";

type QuestionCardProps = {
    question: Question;
    selectedAnswer: number | null;
    onSelectAnswer: (index: number) => void;
};

function QuestionCard({ question, selectedAnswer, onSelectAnswer }: QuestionCardProps) {
    return (
        <div className="question-card">
            <p className="question-card-statement">{question.statement}</p>
            <div className="question-card-alternatives">
                {question.alternatives.map((alternative, index) => (
                    <AnswerOption
                        key={index}
                        text={alternative}
                        index={index}
                        isSelected={selectedAnswer === index}
                        onClick={onSelectAnswer}
                    />
                ))}
            </div>
        </div>
    );
}

export default QuestionCard;
