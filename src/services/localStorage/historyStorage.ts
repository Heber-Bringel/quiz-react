import type { Result } from "../../types/Result";

const HISTORY_KEY = "@quiz_history";

export function getHistory(): Result[] {
    const data = localStorage.getItem(HISTORY_KEY);

    if (!data) {
        return [];
    }

    return JSON.parse(data) as Result[];
}

export function saveResult(result: Result): void {
    const history = getHistory();
    history.push(result);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}
