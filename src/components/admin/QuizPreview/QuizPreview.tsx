import type { Question } from "../../../types/Questions";
import "./QuizPreview.css";

type QuizPreviewProps = {
    title: string;
    description: string;
    questions: Question[];
};

function QuizPreview({ title, description, questions }: QuizPreviewProps) {
    if (!title && !description && questions.length === 0) {
        return null;
    }

    return (
        <div className="quiz-preview">
            <h3 className="quiz-preview-title">{title || "Sem título"}</h3>
            <p className="quiz-preview-description">{description || "Sem descrição"}</p>
            <span className="quiz-preview-count">
                {questions.length} pergunta{questions.length !== 1 ? "s" : ""}
            </span>
        </div>
    );
}

export default QuizPreview;
