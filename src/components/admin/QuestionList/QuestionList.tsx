import type { Question } from "../../../types/Questions";
import "./QuestionList.css";

type QuestionListProps = {
    questions: Question[];
    onRemoveQuestion: (id: string) => void;
};

function QuestionList({ questions, onRemoveQuestion }: QuestionListProps) {
    return (
        <div className="question-list">
            <h3 className="question-list-title">
                Perguntas adicionadas ({questions.length})
            </h3>

            {questions.length === 0 ? (
                <p className="question-list-empty">Nenhuma pergunta adicionada ainda.</p>
            ) : (
                questions.map((question) => (
                    <div key={question.id} className="question-list-item">
                        <span className="question-list-item-text">{question.statement}</span>
                        <button
                            className="question-list-item-remove"
                            onClick={() => onRemoveQuestion(question.id)}
                        >
                            Remover
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

export default QuestionList;
