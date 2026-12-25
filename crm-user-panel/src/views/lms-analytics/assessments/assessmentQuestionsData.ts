export interface LibraryQuestion {
  id: string;
  topic: string;
  topicBadgeClass: string;
  type: string;
  text: string;
}

export const LIBRARY_QUESTIONS: LibraryQuestion[] = [
  { id: "lq1", topic: "React", topicBadgeClass: "badge-primary", type: "Multiple Choice", text: "What problem do compound components solve?" },
  { id: "lq2", topic: "JavaScript", topicBadgeClass: "badge-info", type: "True/False", text: "Closures capture variables by reference, not by value." },
  { id: "lq3", topic: "SQL", topicBadgeClass: "badge-accent", type: "Short Answer", text: "Write a query to return the second-highest salary from an Employees table." },
  { id: "lq4", topic: "CSS", topicBadgeClass: "badge-success", type: "Multiple Choice", text: "Which property creates a new stacking context on its own?" },
  { id: "lq5", topic: "System Design", topicBadgeClass: "badge-warning", type: "Short Answer", text: "How would you shard a multi-tenant database as customer count grows past 10M rows?" },
  { id: "lq6", topic: "JavaScript", topicBadgeClass: "badge-info", type: "Coding", text: "Implement a debounce function with a configurable delay." },
  { id: "lq7", topic: "React", topicBadgeClass: "badge-primary", type: "True/False", text: "useEffect with an empty dependency array runs after every re-render." },
  { id: "lq8", topic: "Security", topicBadgeClass: "badge-danger", type: "Multiple Choice", text: "Which header mitigates clickjacking attacks?" },
  { id: "lq9", topic: "SQL", topicBadgeClass: "badge-accent", type: "Multiple Choice", text: "Which join type returns all rows from both tables, matched where possible?" },
  { id: "lq10", topic: "Networking", topicBadgeClass: "badge-neutral", type: "Fill in the Blank", text: "TCP establishes a connection using a _____-way handshake." },
  { id: "lq11", topic: "CSS", topicBadgeClass: "badge-success", type: "Coding", text: "Write a Flexbox layout that centers a card both vertically and horizontally." },
];

export const QUESTION_TYPES = ["Multiple Choice", "True/False", "Short Answer", "Coding", "Fill in the Blank"];
