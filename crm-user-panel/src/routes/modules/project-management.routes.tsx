import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const projectManagementRoutes: RouteItem[] = [
  {
    id: "109",
    path: route.projects,
    name: "Projects",
    element: lazyRoute(
      () => import("../../views/project-management/projects/projects"),
      "blank",
    ),
    meta_title: "Projects",
  },
  {
    id: "110",
    path: route.projectAdd,
    name: "ProjectAdd",
    element: lazyRoute(
      () => import("../../views/project-management/projects/projectAdd"),
      "blank",
    ),
    meta_title: "New Project",
  },
  {
    id: "111",
    path: route.projectDetails,
    name: "ProjectDetails",
    element: lazyRoute(
      () => import("../../views/project-management/projects/projectDetails"),
      "blank",
    ),
    meta_title: "Project Details",
  },
  {
    id: "112",
    path: route.tasks,
    name: "Tasks",
    element: lazyRoute(
      () => import("../../views/project-management/tasks/tasks"),
      "blank",
    ),
    meta_title: "Tasks",
  },
  {
    id: "113",
    path: route.tasksAdd,
    name: "TasksAdd",
    element: lazyRoute(
      () => import("../../views/project-management/tasks/tasksAdd"),
      "blank",
    ),
    meta_title: "Add Task",
  },
  {
    id: "114",
    path: route.taskDetails,
    name: "TaskDetails",
    element: lazyRoute(
      () => import("../../views/project-management/tasks/taskDetails"),
      "blank",
    ),
    meta_title: "Task Details",
  },
  {
    id: "115",
    path: route.team,
    name: "Team",
    element: lazyRoute(
      () => import("../../views/project-management/team/team"),
      "blank",
    ),
    meta_title: "Team",
  },
  {
    id: "116",
    path: route.timesheets,
    name: "Timesheets",
    element: lazyRoute(
      () => import("../../views/project-management/timesheets/timesheets"),
      "blank",
    ),
    meta_title: "Timesheets",
  },
  {
    id: "117",
    path: route.timesheetAdd,
    name: "TimesheetAdd",
    element: lazyRoute(
      () => import("../../views/project-management/timesheets/timesheetAdd"),
      "blank",
    ),
    meta_title: "Log Time",
  },
  {
    id: "118",
    path: route.timesheetDetails,
    name: "TimesheetDetails",
    element: lazyRoute(
      () => import("../../views/project-management/timesheets/timesheetDetails"),
      "blank",
    ),
    meta_title: "Timesheet Entry Details",
  },
];
