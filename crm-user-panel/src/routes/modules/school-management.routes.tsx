import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const schoolManagementRoutes: RouteItem[] = [
  {
    id: "218",
    path: route.studentDirectory,
    name: "StudentDirectory",
    element: lazyRoute(
      () => import("../../views/school-management/students/studentDirectory"),
      "blank",
    ),
    meta_title: "Students",
  },
  {
    id: "219",
    path: route.studentProfile,
    name: "StudentProfile",
    element: lazyRoute(
      () => import("../../views/school-management/students/studentProfile"),
      "blank",
    ),
    meta_title: "Student Profile",
  },
  {
    id: "220",
    path: route.studentDiscipline,
    name: "StudentDiscipline",
    element: lazyRoute(
      () => import("../../views/school-management/students/studentDiscipline"),
      "blank",
    ),
    meta_title: "Discipline Record",
  },
  {
    id: "221",
    path: route.disciplineIncidentAdd,
    name: "DisciplineIncidentAdd",
    element: lazyRoute(
      () => import("../../views/school-management/students/disciplineIncidentAdd"),
      "blank",
    ),
    meta_title: "Log Incident",
  },
  {
    id: "222",
    path: route.classWorkspace,
    name: "ClassWorkspace",
    element: lazyRoute(
      () => import("../../views/school-management/classes/classWorkspace"),
      "blank",
    ),
    meta_title: "Class Workspace",
  },
  {
    id: "223",
    path: route.attendanceList,
    name: "AttendanceList",
    element: lazyRoute(
      () => import("../../views/school-management/attendance/attendanceList"),
      "blank",
    ),
    meta_title: "Attendance",
  },
  {
    id: "224",
    path: route.attendanceAdd,
    name: "AttendanceAdd",
    element: lazyRoute(
      () => import("../../views/school-management/attendance/attendanceAdd"),
      "blank",
    ),
    meta_title: "Mark Attendance",
  },
  {
    id: "225",
    path: route.attendanceEdit,
    name: "AttendanceEdit",
    element: lazyRoute(
      () => import("../../views/school-management/attendance/attendanceEdit"),
      "blank",
    ),
    meta_title: "Regularize Attendance",
  },
  {
    id: "226",
    path: route.attendanceDetails,
    name: "AttendanceDetails",
    element: lazyRoute(
      () => import("../../views/school-management/attendance/attendanceDetails"),
      "blank",
    ),
    meta_title: "Attendance Details",
  },
  {
    id: "227",
    path: route.examPlanner,
    name: "ExamPlanner",
    element: lazyRoute(
      () => import("../../views/school-management/exams/examPlanner"),
      "blank",
    ),
    meta_title: "Exam Planner",
  },
  {
    id: "228",
    path: route.questionBank,
    name: "QuestionBank",
    element: lazyRoute(
      () => import("../../views/school-management/exams/questionBank"),
      "blank",
    ),
    meta_title: "Question Bank",
  },
  {
    id: "229",
    path: route.questionBankAdd,
    name: "QuestionBankAdd",
    element: lazyRoute(
      () => import("../../views/school-management/exams/questionBankAdd"),
      "blank",
    ),
    meta_title: "Add Question",
  },
  {
    id: "469",
    path: route.assignments,
    name: "Assignments",
    element: lazyRoute(
      () => import("../../views/school-management/classes/assignments"),
      "blank",
    ),
    meta_title: "Assignments",
  },
  {
    id: "470",
    path: route.assignmentAdd,
    name: "AssignmentAdd",
    element: lazyRoute(
      () => import("../../views/school-management/classes/assignmentAdd"),
      "blank",
    ),
    meta_title: "Create Assignment",
  },
];
