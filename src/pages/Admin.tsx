import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Question } from "../types/Questions";
import type { CreateQuestionData } from "../types/CreateQuestionData";
import { saveQuiz } from "../services/localStorage/quizStorage";
import { generateId } from "../utils/generateId";
import Container from "../components/ui/Container/Container";
import Button from "../components/ui/Button/Button";
import QuizForm from "../components/admin/QuizForm/QuizForm";
import QuestionForm from "../components/admin/QuestionForm/QuestionForm";
import QuestionList from "../components/admin/QuestionList/QuestionList";
import QuizPreview from "../components/admin/QuizPreview/QuizPreview";
import "./Admin.css";

function Admin() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [questions, setQuestions] = useState<Question[]>([]);
    const navigate = useNavigate();

    function handleAddQuestion(data: CreateQuestionData) {
        const newQuestion: Question = {
            id: generateId(),
            statement: data.statement,
            alternatives: data.alternatives,
            correctAnswer: data.correctAnswer,
        };

        setQuestions([...questions, newQuestion]);
    }

    function handleRemoveQuestion(id: string) {
        setQuestions(questions.filter((q) => q.id !== id));
    }

    function handleSaveQuiz() {
        if (!title.trim()) {
            alert("Informe o título do quiz.");
            return;
        }

        if (questions.length === 0) {
            alert("Adicione pelo menos uma pergunta.");
            return;
        }

        const quiz = {
            id: generateId(),
            title,
            description,
            questions,
        };

        saveQuiz(quiz);

        alert("Quiz salvo com sucesso!");
        navigate("/");
    }

    return (
        <Container>
            <div className="admin-page">
                <div className="admin-header">
                    <h1>Criar Quiz</h1>
                    <Button onClick={() => navigate("/")} variant="secondary">
                        Voltar
                    </Button>
                </div>

                <div className="admin-sections">
                    <div>
                        <h2 className="admin-section-title">Informações do Quiz</h2>
                        <QuizForm
                            title={title}
                            description={description}
                            onTitleChange={setTitle}
                            onDescriptionChange={setDescription}
                        />
                    </div>

                    <div>
                        <h2 className="admin-section-title">Perguntas</h2>
                        <QuestionForm onAddQuestion={handleAddQuestion} />
                    </div>

                    <QuestionList
                        questions={questions}
                        onRemoveQuestion={handleRemoveQuestion}
                    />

                    <QuizPreview
                        title={title}
                        description={description}
                        questions={questions}
                    />

                    <div className="admin-save-area">
                        <Button onClick={handleSaveQuiz}>
                            Salvar Quiz
                        </Button>
                    </div>
                </div>
            </div>
        </Container>
    );
}

export default Admin;