
export type Page = 'Home' | 'Learn' | 'Games' | 'Activities' | 'Subscribe';

export interface GalileanAnswer {
    answer: string;
    points: number;
}

export interface GalileanQuestion {
    question: string;
    answers: GalileanAnswer[];
}

export interface QuizQuestion {
    question: string;
    options: string[];
    correctAnswer: string;
}
