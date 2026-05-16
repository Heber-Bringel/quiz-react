import { useState } from "react";
import type { CreateQuestionData } from "../../../types/CreateQuestionData";
import Input from "../../ui/Input/Input";
import Button from "../../ui/Button/Button";
import "./QuestionForm.css";

type QuestionFormProps = {
    onAddQuestion: (data: CreateQuestionData) => void;
};

function QuestionForm({ onAddQuestion }: QuestionFormProps) {
    const [statement, setStatement] = useState("");
    const [alternatives, setAlternatives] = useState(["", "", "", ""]);
    const [correctAnswer, setCorrectAnswer] = useState(0);

    function handleAlternativeChange(index: number, value: string) {
        const updated = [...alternatives];
        updated[index] = value;
        setAlternatives(updated);
    }

    function handleSubmit() {
        const hasEmptyField = !statement || alternatives.some((alt) => !alt.trim());

        if (hasEmptyField) {
            alert("Preencha todos os campos da pergunta.");
            return;
        }

        onAddQuestion({
            statement,
            alternatives,
            correctAnswer,
        });

        setStatement("");
        setAlternatives(["", "", "", ""]);
        setCorrectAnswer(0);
    }

    return (
        <div className="question-form">
            <h3 className="question-form-title">Nova Pergunta</h3>

            <Input
                label="Enunciado"
                placeholder="Digite o enunciado da pergunta"
                value={statement}
                onChange={setStatement}
            />

            <div className="question-form-alternatives">
                {alternatives.map((alt, index) => (
                    <Input
                        key={index}
                        label={`Alternativa ${index + 1}`}
                        placeholder={`Digite a alternativa ${index + 1}`}
                        value={alt}
                        onChange={(value) => handleAlternativeChange(index, value)}
                    />
                ))}
            </div>

            <div className="question-form-correct">
                <label>Resposta correta</label>
                <select
                    value={correctAnswer}
                    onChange={(e) => setCorrectAnswer(Number(e.target.value))}
                >
                    {alternatives.map((_, index) => (
                        <option key={index} value={index}>
                            Alternativa {index + 1}
                        </option>
                    ))}
                </select>
            </div>

            <Button onClick={handleSubmit} variant="secondary">
                Adicionar Pergunta
            </Button>
        </div>
    );
}

export default QuestionForm;
