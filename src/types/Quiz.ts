import type { Question } from "./Questions";

export type Quiz = {
    id: string;
    title: string;
    description: string;
    questions: Question[];
}
