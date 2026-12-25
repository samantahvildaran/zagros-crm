import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const applicationRoutes: RouteItem[] = [
  {
    id: "55",
    path: route.chat,
    name: "Chat",
    element: lazyRoute(() => import("../../views/application/chat"), "blank"),
    meta_title: "گفتگو",
  },
  {
    id: "56",
    path: route.aiChat,
    name: "AiChat",
    element: lazyRoute(() => import("../../views/application/aiChat"), "blank"),
    meta_title: "گفتگوی هوش مصنوعی",
  },
  {
    id: "57",
    path: route.voiceCall,
    name: "VoiceCall",
    element: lazyRoute(() => import("../../views/application/voiceCall"), "blank"),
    meta_title: "Voice Call",
  },
  {
    id: "58",
    path: route.videoCall,
    name: "VideoCall",
    element: lazyRoute(() => import("../../views/application/videoCall"), "blank"),
    meta_title: "Video Call",
  },
  {
    id: "59",
    path: route.calendar,
    name: "Calendar",
    element: lazyRoute(() => import("../../views/application/calendar"), "blank"),
    meta_title: "Calendar",
  },
  {
    id: "60",
    path: route.email,
    name: "Email",
    element: lazyRoute(() => import("../../views/application/email"), "blank"),
    meta_title: "پیام‌ها",
  },
  {
    id: "61",
    path: route.emailView,
    name: "EmailView",
    element: lazyRoute(() => import("../../views/application/emailView"), "blank"),
    meta_title: "مشاهده پیام",
  },
  {
    id: "62",
    path: route.emailCompose,
    name: "EmailCompose",
    element: lazyRoute(
      () => import("../../views/application/emailCompose"),
      "blank",
    ),
    meta_title: "نوشتن پیام",
  },
  {
    id: "63",
    path: route.fileManager,
    name: "Catalog",
    element: lazyRoute(
      () => import("../../views/application/factoryCatalog"),
      "blank",
    ),
    meta_title: "کاتالوگ کارخانه‌ها",
  },
  {
    id: "64",
    path: route.kanbanBoard,
    name: "KanbanBoard",
    element: lazyRoute(
      () => import("../../views/application/kanbanBoard"),
      "blank",
    ),
    meta_title: "Kanban Board",
  },
  {
    id: "65",
    path: route.notes,
    name: "Notes",
    element: lazyRoute(() => import("../../views/application/notes"), "blank"),
    meta_title: "Notes",
  },
  {
    id: "66",
    path: route.todo,
    name: "Todo",
    element: lazyRoute(() => import("../../views/application/todo"), "blank"),
    meta_title: "To Do",
  },
  {
    id: "67",
    path: route.workflowApprovals,
    name: "WorkflowApprovals",
    element: lazyRoute(
      () => import("../../views/application/workflowApprovals"),
      "blank",
    ),
    meta_title: "Workflow & Approvals",
  },
  {
    id: "68",
    path: route.workflowApprovalLevels,
    name: "WorkflowApprovalLevels",
    element: lazyRoute(
      () => import("../../views/application/workflowApprovalLevels"),
      "blank",
    ),
    meta_title: "Approval Levels",
  },
  {
    id: "69",
    path: route.workflowRequests,
    name: "WorkflowRequests",
    element: lazyRoute(
      () => import("../../views/application/workflowRequests"),
      "blank",
    ),
    meta_title: "Requests",
  },
  {
    id: "70",
    path: route.workflowActions,
    name: "WorkflowActions",
    element: lazyRoute(
      () => import("../../views/application/workflowActions"),
      "blank",
    ),
    meta_title: "Actions / Audit",
  },
  {
    id: "119",
    path: route.taskAdd,
    name: "TaskAdd",
    element: lazyRoute(() => import("../../views/application/taskAdd"), "blank"),
    meta_title: "Add Card",
  },
];
