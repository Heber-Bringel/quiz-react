import Input from "../../ui/Input/Input";
import TextArea from "../../ui/TextArea/TextArea";
import "./QuizForm.css";

type QuizFormProps = {
    title: string;
    description: string;
    onTitleChange: (value: string) => void;
    onDescriptionChange: (value: string) => void;
};

function QuizForm({ title, description, onTitleChange, onDescriptionChange }: QuizFormProps) {
    return (
        <div className="quiz-form">
            <Input
                label="Título do Quiz"
                placeholder="Ex: Quiz de JavaScript"
                value={title}
                onChange={onTitleChange}
            />
            <TextArea
                label="Descrição"
                placeholder="Ex: Teste seus conhecimentos sobre JS"
                value={description}
                onChange={onDescriptionChange}
            />
        </div>
    );
}

export default QuizForm;
