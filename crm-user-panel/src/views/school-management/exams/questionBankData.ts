export interface QuestionEntry {
  id: string;
  text: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  type: "Multiple Choice" | "True/False" | "Short Answer" | "Essay";
  status: "Published" | "Needs Review";
  marks: string;
  usedInQuizzes: number;
  lastUsed: string;
  addedBy: string;
}

export const QUESTIONS: QuestionEntry[] = [
  { id: "q1", text: "Solve for x: 2x² + 5x - 3 = 0", topic: "Algebra", difficulty: "Medium", type: "Multiple Choice", status: "Published", marks: "2 marks", usedInQuizzes: 12, lastUsed: "3 days ago", addedBy: "R. Fenwick" },
  { id: "q2", text: "Prove that the sum of interior angles of a hexagon is 720°", topic: "Geometry", difficulty: "Hard", type: "Essay", status: "Published", marks: "5 marks", usedInQuizzes: 8, lastUsed: "1 week ago", addedBy: "M. Okonkwo" },
  { id: "q3", text: "sin²(θ) + cos²(θ) = 1 holds true for all real values of θ.", topic: "Trigonometry", difficulty: "Easy", type: "True/False", status: "Needs Review", marks: "1 mark", usedInQuizzes: 21, lastUsed: "yesterday", addedBy: "R. Fenwick" },
  { id: "q4", text: "Find the derivative of f(x) = 3x³ - 4x² + 2x - 7", topic: "Calculus", difficulty: "Hard", type: "Short Answer", status: "Published", marks: "3 marks", usedInQuizzes: 15, lastUsed: "5 days ago", addedBy: "A. Lindqvist" },
  { id: "q5", text: "What is the median of the data set: 4, 8, 15, 16, 23, 42?", topic: "Statistics", difficulty: "Medium", type: "Multiple Choice", status: "Published", marks: "2 marks", usedInQuizzes: 19, lastUsed: "2 days ago", addedBy: "M. Okonkwo" },
  { id: "q6", text: "Simplify the expression: (3x + 2)(x - 5)", topic: "Algebra", difficulty: "Easy", type: "Short Answer", status: "Needs Review", marks: "2 marks", usedInQuizzes: 6, lastUsed: "2 weeks ago", addedBy: "A. Lindqvist" },
  { id: "q7", text: "What is the area of a circle with radius 7 cm? (Use π = 22/7)", topic: "Geometry", difficulty: "Medium", type: "Multiple Choice", status: "Published", marks: "2 marks", usedInQuizzes: 27, lastUsed: "today", addedBy: "R. Fenwick" },
  { id: "q8", text: "Evaluate the definite integral of f(x) = x² from x = 0 to x = 3, showing all working.", topic: "Calculus", difficulty: "Hard", type: "Essay", status: "Published", marks: "6 marks", usedInQuizzes: 4, lastUsed: "1 month ago", addedBy: "A. Lindqvist" },
];

export const QUESTION_TOPICS = ["All Topics", "Algebra", "Geometry", "Trigonometry", "Calculus", "Statistics"];
export const QUESTION_DIFFICULTIES = ["All Difficulties", "Easy", "Medium", "Hard"];
export const QUESTION_TYPES = ["All Types", "Multiple Choice", "True/False", "Short Answer", "Essay"];

export const TOPIC_BADGE_CLASS: Record<string, string> = {
  Algebra: "badge-primary",
  Geometry: "badge-info",
  Trigonometry: "badge-primary",
  Calculus: "badge-primary",
  Statistics: "badge-info",
};
export const DIFFICULTY_BADGE_CLASS: Record<QuestionEntry["difficulty"], string> = {
  Easy: "badge-neutral",
  Medium: "badge-neutral",
  Hard: "badge-warning",
};
export const STATUS_BADGE_CLASS: Record<QuestionEntry["status"], string> = {
  Published: "badge-success",
  "Needs Review": "badge-warning",
};
