export function percentageMessage(percentage: number): string {
    if (percentage === 100) {
        return "🏆 Perfeito! Você acertou todas!";
    }

    if (percentage >= 80) {
        return "🎉 Muito bom! Você mandou bem!";
    }

    if (percentage >= 60) {
        return "👍 Bom trabalho! Continue praticando!";
    }

    if (percentage >= 40) {
        return "📚 Razoável. Que tal revisar o conteúdo?";
    }

    return "💪 Não desanime! Tente novamente!";
}
