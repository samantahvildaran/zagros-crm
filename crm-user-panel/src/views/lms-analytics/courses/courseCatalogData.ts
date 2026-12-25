export interface ContinueLearningCourse {
  title: string;
  progress: number;
  gradientClass: string;
  barClass: string;
}

export const CONTINUE_LEARNING: ContinueLearningCourse[] = [
  { title: "Advanced React Patterns", progress: 72, gradientClass: "u-background-linear-gradient-135deg-color-primary-400-color-pr", barClass: "u-background-color-primary-500" },
  { title: "Data Structures & Algorithms", progress: 45, gradientClass: "u-background-linear-gradient-135deg-color-info-400-color-info", barClass: "u-background-color-info-500" },
  { title: "Product Strategy Essentials", progress: 18, gradientClass: "u-background-linear-gradient-135deg-color-accent-400-color-acc", barClass: "u-background-color-accent-500" },
];

export interface CourseCategory {
  name: string;
  icon: string;
  count: number;
  chipClass: string;
}

export const CATEGORIES: CourseCategory[] = [
  { name: "Development", icon: "icon-code-2", count: 32, chipClass: "u-background-color-primary-50_color-color-primary-600" },
  { name: "Design", icon: "icon-palette", count: 14, chipClass: "u-background-color-success-50_color-color-success-600" },
  { name: "Data Science", icon: "icon-database", count: 18, chipClass: "u-background-color-info-50_color-color-info-600" },
  { name: "Business", icon: "icon-briefcase", count: 12, chipClass: "u-background-color-accent-50_color-color-accent-600" },
  { name: "Marketing", icon: "icon-megaphone", count: 8, chipClass: "u-background-color-warning-50_color-color-warning-600" },
];

export interface CatalogCourse {
  id: string;
  title: string;
  instructor: string;
  avatar: string;
  category: string;
  rating: string;
  enrolled: string;
  gradientClass: string;
  badge?: { label: string; className: string; icon?: string };
}

export const COURSES: CatalogCourse[] = [
  {
    id: "advanced-react-patterns",
    title: "Advanced React Patterns",
    instructor: "Aisha Rahman",
    avatar: "assets/img/avatar/avatar-03.jpg",
    category: "Development",
    rating: "4.8",
    enrolled: "4,820 enrolled",
    gradientClass: "u-background-linear-gradient-135deg-color-primary-400-color-pr",
    badge: { label: "Featured", className: "badge-danger", icon: "icon-flame" },
  },
  {
    id: "data-structures-algorithms",
    title: "Data Structures & Algorithms",
    instructor: "Owen Ng",
    avatar: "assets/img/avatar/avatar-12.jpg",
    category: "Data Science",
    rating: "4.6",
    enrolled: "8,420 enrolled",
    gradientClass: "u-background-linear-gradient-135deg-color-info-400-color-info",
  },
  {
    id: "ux-research-fundamentals",
    title: "UX Research Fundamentals",
    instructor: "James Miller",
    avatar: "assets/img/avatar/avatar-15.jpg",
    category: "Design",
    rating: "4.9",
    enrolled: "2,140 enrolled",
    gradientClass: "u-background-linear-gradient-135deg-color-success-400-color-su",
  },
  {
    id: "product-strategy-essentials",
    title: "Product Strategy Essentials",
    instructor: "Priya Sharma",
    avatar: "assets/img/avatar/avatar-04.jpg",
    category: "Business",
    rating: "4.5",
    enrolled: "3,280 enrolled",
    gradientClass: "u-background-linear-gradient-135deg-color-accent-400-color-acc",
  },
  {
    id: "growth-marketing-playbook",
    title: "Growth Marketing Playbook",
    instructor: "David Kim",
    avatar: "assets/img/avatar/avatar-16.jpg",
    category: "Marketing",
    rating: "4.4",
    enrolled: "6,910 enrolled",
    gradientClass: "relative bg-[linear-gradient(135deg,var(--color-warning-400),var(--color-warning-600))]",
    badge: { label: "Free", className: "badge-success" },
  },
  {
    id: "nodejs-microservices",
    title: "Node.js Microservices",
    instructor: "Ava Kensington",
    avatar: "assets/img/avatar/avatar-08.jpg",
    category: "Development",
    rating: "4.7",
    enrolled: "5,340 enrolled",
    gradientClass: "u-background-linear-gradient-135deg-color-primary-500-color-pr",
  },
  {
    id: "machine-learning-foundations",
    title: "Machine Learning Foundations",
    instructor: "Grace Okafor",
    avatar: "assets/img/avatar/avatar-19.jpg",
    category: "Data Science",
    rating: "4.8",
    enrolled: "9,120 enrolled",
    gradientClass: "bg-[linear-gradient(135deg,var(--color-info-500),var(--color-info-700))]",
  },
];

export const LEARNING_PATHS = [
  { name: "Frontend Engineer", icon: "is-primary", count: "12 courses" },
  { name: "Data Analyst", icon: "is-info", count: "9 courses" },
  { name: "Product Designer", icon: "is-success", count: "7 courses" },
];

export const TOP_INSTRUCTORS = [
  { name: "Aisha Rahman", avatar: "assets/img/avatar/avatar-03.jpg", detail: "4 courses · 4.8 avg" },
  { name: "Grace Okafor", avatar: "assets/img/avatar/avatar-19.jpg", detail: "3 courses · 4.8 avg" },
  { name: "Sofia Reyes", avatar: "assets/img/avatar/avatar-21.jpg", detail: "2 courses · 4.9 avg" },
];

export const TRENDING = [
  { title: "Machine Learning Foundations", change: "+18%" },
  { title: "Advanced React Patterns", change: "+12%" },
  { title: "Growth Marketing Playbook", change: "+7%" },
];

export const SORT_OPTIONS = ["Sort: Most Popular", "Sort: Highest Rated", "Sort: Newest"];
