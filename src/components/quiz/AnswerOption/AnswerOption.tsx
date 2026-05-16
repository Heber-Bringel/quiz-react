import "./AnswerOption.css";

type AnswerOptionProps = {
    text: string;
    index: number;
    isSelected: boolean;
    onClick: (index: number) => void;
};

function AnswerOption({ text, index, isSelected, onClick }: AnswerOptionProps) {
    const selectedClass = isSelected ? "answer-option-selected" : "";

    return (
        <button
            className={`answer-option ${selectedClass}`}
            onClick={() => onClick(index)}
        >
            {text}
        </button>
    );
}

export default AnswerOption;
