export interface QuizAnswerOption {
  text: string;
  correct?: boolean;
}

export interface QuizQuestion {
  id: string;
  text: string;
  type: string;
  points: number;
  options: QuizAnswerOption[];
}

export const INITIAL_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    text: "What problem do compound components solve?",
    type: "Multiple Choice",
    points: 10,
    options: [
      { text: "Implicit state sharing between related components", correct: true },
      { text: "Reducing bundle size" },
      { text: "Improving CSS specificity" },
    ],
  },
];
