import "./Card.css";

type CardProps = {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
};

function Card({ children, onClick, className = "" }: CardProps) {
    const clickableClass = onClick ? "card-clickable" : "";

    return (
        <div
            className={`card ${clickableClass} ${className}`}
            onClick={onClick}
        >
            {children}
        </div>
    );
}

export default Card;
