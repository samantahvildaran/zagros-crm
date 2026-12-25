export interface LessonNote {
  id: string;
  timestamp: string;
  text: string;
}

export const INITIAL_NOTES: LessonNote[] = [
  { id: "note-1", timestamp: "04:12", text: "Context provider wraps the Tabs root — children read state via useContext, not props." },
  { id: "note-2", timestamp: "11:47", text: "Remember to memoize the context value to avoid re-rendering every child on each keystroke." },
];

export interface DiscussionComment {
  id: string;
  name: string;
  avatar: string;
  time: string;
  text: string;
  isInstructor?: boolean;
}

export const DISCUSSION_COMMENTS: DiscussionComment[] = [
  {
    id: "comment-1",
    name: "Marcus Lee",
    avatar: "assets/img/avatar/avatar-21.jpg",
    time: "2 days ago",
    text: "At 09:30 you mention cloning children with cloneElement — is that still the recommended approach, or should we just use context everywhere?",
  },
  {
    id: "comment-2",
    name: "Priya Nair",
    avatar: "assets/img/avatar/avatar-08.jpg",
    time: "1 day ago",
    isInstructor: true,
    text: "Good question — context is preferred for most cases now. cloneElement is still handy when you don't control the child tree directly.",
  },
];

export interface LessonDownload {
  name: string;
  size: string;
  icon: string;
  chipClass: string;
}

export const LESSON_DOWNLOADS: LessonDownload[] = [
  { name: "Compound_Components_Slides.pdf", size: "2.3 MB", icon: "icon-file-text", chipClass: "is-danger" },
  { name: "lesson-2-starter.zip", size: "640 KB", icon: "icon-folder-code", chipClass: "is-success" },
  { name: "lesson-2-solution.zip", size: "712 KB", icon: "icon-file-code", chipClass: "is-primary" },
];

export type LessonState = "done" | "current" | "upcoming" | "locked";

export interface CourseLesson {
  title: string;
  detail: string;
  state: LessonState;
  icon: string;
}

export interface CourseChapter {
  title: string;
  progress: string;
  lessons: CourseLesson[];
}

export const CURRICULUM: CourseChapter[] = [
  {
    title: "Chapter 1: Getting Started",
    progress: "2/4",
    lessons: [
      { title: "Introduction to React Patterns", detail: "12 min video", state: "done", icon: "icon-check" },
      { title: "Compound Components", detail: "18 min · In progress", state: "current", icon: "icon-play-circle" },
      { title: "Render Props & Hooks", detail: "15 min video", state: "upcoming", icon: "icon-play" },
      { title: "Chapter 1 Quiz", detail: "10 questions", state: "upcoming", icon: "icon-file-question" },
    ],
  },
  {
    title: "Chapter 2: Compound Components",
    progress: "0/6",
    lessons: [
      { title: "Sharing State via Context", detail: "14 min video", state: "locked", icon: "icon-lock" },
      { title: "Building a Tabs Component", detail: "21 min video", state: "locked", icon: "icon-lock" },
      { title: "Building an Accordion", detail: "17 min video", state: "locked", icon: "icon-lock" },
    ],
  },
  {
    title: "Chapter 3: Render Props & Hooks",
    progress: "0/5",
    lessons: [
      { title: "Render Props Pattern", detail: "16 min video", state: "locked", icon: "icon-lock" },
      { title: "Custom Hooks Deep Dive", detail: "22 min video", state: "locked", icon: "icon-lock" },
    ],
  },
];

export const CHAPTER_SUMMARY = [
  { number: 1, title: "Getting Started", lessons: "4 lessons" },
  { number: 2, title: "Compound Components", lessons: "6 lessons" },
  { number: 3, title: "Render Props & Hooks", lessons: "5 lessons" },
];
