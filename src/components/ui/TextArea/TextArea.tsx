import "./TextArea.css";

type TextAreaProps = {
    label?: string;
    placeholder?: string;
    value: string;
    onChange: (value: string) => void;
};

function TextArea({ label, placeholder, value, onChange }: TextAreaProps) {
    return (
        <div className="textarea-group">
            {label && <label className="textarea-label">{label}</label>}
            <textarea
                className="textarea-field"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
}

export default TextArea;
