import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const lmsAnalyticsRoutes: RouteItem[] = [
  {
    id: "230",
    path: route.courseCatalog,
    name: "CourseCatalog",
    element: lazyRoute(
      () => import("../../views/lms-analytics/courses/courseCatalog"),
      "blank",
    ),
    meta_title: "Course Catalog",
  },
  {
    id: "231",
    path: route.courseBuilder,
    name: "CourseBuilder",
    element: lazyRoute(
      () => import("../../views/lms-analytics/courses/courseBuilder"),
      "blank",
    ),
    meta_title: "Course Builder",
  },
  {
    id: "232",
    path: route.courseCertificates,
    name: "CourseCertificates",
    element: lazyRoute(
      () => import("../../views/lms-analytics/courses/courseCertificates"),
      "blank",
    ),
    meta_title: "Certificate of Completion",
  },
  {
    id: "233",
    path: route.courseLessons,
    name: "CourseLessons",
    element: lazyRoute(
      () => import("../../views/lms-analytics/courses/courseLessons"),
      "blank",
    ),
    meta_title: "Course Lessons",
  },
  {
    id: "234",
    path: route.learningPath,
    name: "LearningPath",
    element: lazyRoute(
      () => import("../../views/lms-analytics/courses/learningPath"),
      "blank",
    ),
    meta_title: "Learning Path",
  },
  {
    id: "235",
    path: route.quizBuilder,
    name: "QuizBuilder",
    element: lazyRoute(
      () => import("../../views/lms-analytics/assessments/quizBuilder"),
      "blank",
    ),
    meta_title: "Quiz Builder",
  },
  {
    id: "236",
    path: route.assessmentQuestions,
    name: "AssessmentQuestions",
    element: lazyRoute(
      () => import("../../views/lms-analytics/assessments/assessmentQuestions"),
      "blank",
    ),
    meta_title: "Question Library",
  },
  {
    id: "237",
    path: route.lmsActivityFeed,
    name: "LmsActivityFeed",
    element: lazyRoute(
      () => import("../../views/lms-analytics/engagement/lmsActivityFeed"),
      "blank",
    ),
    meta_title: "Activity Feed",
  },
  {
    id: "238",
    path: route.lmsDiscussions,
    name: "LmsDiscussions",
    element: lazyRoute(
      () => import("../../views/lms-analytics/engagement/lmsDiscussions"),
      "blank",
    ),
    meta_title: "Discussions",
  },
  {
    id: "239",
    path: route.lmsForums,
    name: "LmsForums",
    element: lazyRoute(
      () => import("../../views/lms-analytics/engagement/lmsForums"),
      "blank",
    ),
    meta_title: "Forums",
  },
  {
    id: "240",
    path: route.forumTopicAdd,
    name: "ForumTopicAdd",
    element: lazyRoute(
      () => import("../../views/lms-analytics/engagement/forumTopicAdd"),
      "blank",
    ),
    meta_title: "New Topic",
  },
  {
    id: "241",
    path: route.lmsPolls,
    name: "LmsPolls",
    element: lazyRoute(
      () => import("../../views/lms-analytics/engagement/lmsPolls"),
      "blank",
    ),
    meta_title: "Polls",
  },
  {
    id: "242",
    path: route.pollAdd,
    name: "PollAdd",
    element: lazyRoute(
      () => import("../../views/lms-analytics/engagement/pollAdd"),
      "blank",
    ),
    meta_title: "Create Poll",
  },
  {
    id: "243",
    path: route.learnerProfile,
    name: "LearnerProfile",
    element: lazyRoute(
      () => import("../../views/lms-analytics/learners/learnerProfile"),
      "blank",
    ),
    meta_title: "Learner Profile",
  },
  {
    id: "244",
    path: route.examAnalytics,
    name: "ExamAnalytics",
    element: lazyRoute(
      () => import("../../views/lms-analytics/exam-analytics/examAnalytics"),
      "blank",
    ),
    meta_title: "Exam Analytics",
  },
  {
    id: "245",
    path: route.resultSheet,
    name: "ResultSheet",
    element: lazyRoute(
      () => import("../../views/lms-analytics/exam-analytics/resultSheet"),
      "blank",
    ),
    meta_title: "Result Sheet",
  },
];
