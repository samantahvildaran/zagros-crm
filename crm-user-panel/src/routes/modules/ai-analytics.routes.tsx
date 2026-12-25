import type { RouteItem } from "../../core/data/interface";
import { all_routes } from "../all_routes";
import { lazyRoute } from "../lazyRoute";

const route = all_routes;

export const aiAnalyticsRoutes: RouteItem[] = [
  {
    id: "339",
    path: route.aiRecommendations,
    name: "AiRecommendations",
    element: lazyRoute(
      () => import("../../views/ai-analytics/ai-insight/aiRecommendations"),
      "blank",
    ),
    meta_title: "Ai Recommendations",
  },
  {
    id: "340",
    path: route.insightsList,
    name: "InsightsList",
    element: lazyRoute(
      () => import("../../views/ai-analytics/ai-insight/insightsList"),
      "blank",
    ),
    meta_title: "Insights List",
  },
  {
    id: "341",
    path: route.chatbotConversations,
    name: "ChatbotConversations",
    element: lazyRoute(
      () => import("../../views/ai-analytics/chatbot-assistant/chatbotConversations"),
      "blank",
    ),
    meta_title: "Chatbot Conversations",
  },
  {
    id: "342",
    path: route.chatbotKnowledgeAdd,
    name: "ChatbotKnowledgeAdd",
    element: lazyRoute(
      () => import("../../views/ai-analytics/chatbot-assistant/chatbotKnowledgeAdd"),
      "blank",
    ),
    meta_title: "Chatbot Knowledge Add",
  },
  {
    id: "343",
    path: route.chatbotKnowledgeBase,
    name: "ChatbotKnowledgeBase",
    element: lazyRoute(
      () => import("../../views/ai-analytics/chatbot-assistant/chatbotKnowledgeBase"),
      "blank",
    ),
    meta_title: "Chatbot Knowledge Base",
  },
  {
    id: "344",
    path: route.chatbotKnowledgeEdit,
    name: "ChatbotKnowledgeEdit",
    element: lazyRoute(
      () => import("../../views/ai-analytics/chatbot-assistant/chatbotKnowledgeEdit"),
      "blank",
    ),
    meta_title: "Chatbot Knowledge Edit",
  },
  {
    id: "345",
    path: route.modelApiKeys,
    name: "ModelApiKeys",
    element: lazyRoute(
      () => import("../../views/ai-analytics/modal-settings/modelApiKeys"),
      "blank",
    ),
    meta_title: "Model Api Keys",
  },
  {
    id: "346",
    path: route.modelDetails,
    name: "ModelDetails",
    element: lazyRoute(
      () => import("../../views/ai-analytics/modal-settings/modelDetails"),
      "blank",
    ),
    meta_title: "Model Details",
  },
  {
    id: "347",
    path: route.modelSettingsList,
    name: "ModelSettingsList",
    element: lazyRoute(
      () => import("../../views/ai-analytics/modal-settings/modelSettingsList"),
      "blank",
    ),
    meta_title: "Model Settings List",
  },
  {
    id: "348",
    path: route.modelUsageLogs,
    name: "ModelUsageLogs",
    element: lazyRoute(
      () => import("../../views/ai-analytics/modal-settings/modelUsageLogs"),
      "blank",
    ),
    meta_title: "Model Usage Logs",
  },
  {
    id: "349",
    path: route.predictionAdd,
    name: "PredictionAdd",
    element: lazyRoute(
      () => import("../../views/ai-analytics/predictions/predictionAdd"),
      "blank",
    ),
    meta_title: "Prediction Add",
  },
  {
    id: "350",
    path: route.predictionDetails,
    name: "PredictionDetails",
    element: lazyRoute(
      () => import("../../views/ai-analytics/predictions/predictionDetails"),
      "blank",
    ),
    meta_title: "Prediction Details",
  },
  {
    id: "351",
    path: route.predictionEdit,
    name: "PredictionEdit",
    element: lazyRoute(
      () => import("../../views/ai-analytics/predictions/predictionEdit"),
      "blank",
    ),
    meta_title: "Prediction Edit",
  },
  {
    id: "352",
    path: route.predictionsList,
    name: "PredictionsList",
    element: lazyRoute(
      () => import("../../views/ai-analytics/predictions/predictionsList"),
      "blank",
    ),
    meta_title: "Predictions List",
  },
  {
    id: "423",
    path: route.modelAdd,
    name: "ModelAdd",
    element: lazyRoute(
      () => import("../../views/ai-analytics/modal-settings/modelAdd"),
      "blank",
    ),
    meta_title: "Add Model",
  },
  {
    id: "424",
    path: route.modelEdit,
    name: "ModelEdit",
    element: lazyRoute(
      () => import("../../views/ai-analytics/modal-settings/modelEdit"),
      "blank",
    ),
    meta_title: "Edit Model",
  },
  {
    id: "425",
    path: route.insightDetails,
    name: "InsightDetails",
    element: lazyRoute(
      () => import("../../views/ai-analytics/ai-insight/insightDetails"),
      "blank",
    ),
    meta_title: "Insight Details",
  },
  {
    id: "426",
    path: route.savedInsights,
    name: "SavedInsights",
    element: lazyRoute(
      () => import("../../views/ai-analytics/ai-insight/savedInsights"),
      "blank",
    ),
    meta_title: "Saved Insights",
  },
  {
    id: "427",
    path: route.chatbotConversationDetails,
    name: "ChatbotConversationDetails",
    element: lazyRoute(
      () => import("../../views/ai-analytics/chatbot-assistant/chatbotConversationDetails"),
      "blank",
    ),
    meta_title: "Chatbot Conversation Details",
  },
  {
    id: "428",
    path: route.chatbotExport,
    name: "ChatbotExport",
    element: lazyRoute(
      () => import("../../views/ai-analytics/chatbot-assistant/chatbotExport"),
      "blank",
    ),
    meta_title: "Export Chatbot Conversations",
  },
  {
    id: "429",
    path: route.predictionsExport,
    name: "PredictionsExport",
    element: lazyRoute(
      () => import("../../views/ai-analytics/predictions/predictionsExport"),
      "blank",
    ),
    meta_title: "Export Predictions",
  },
];
