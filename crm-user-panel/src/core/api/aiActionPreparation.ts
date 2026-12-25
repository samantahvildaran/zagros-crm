/** V8: authoritative form prefill, never submit directly from the AI card. */
import { apiPost } from './apiClient';

export type AiActionPayload = Record<string, unknown>;
export type PreparedAiAction = {
  suggestionKey: string;
  action: {
    type: 'CREATE_TASK' | 'CREATE_LEAD' | 'CREATE_FOLLOW_UP' | 'CREATE_NOTE' | 'VIEW_FOLLOW_UP';
    label: string;
    payload: AiActionPayload;
    requiresApproval: true;
  };
  reviewFields: string[];
  fieldSources: Record<string, string>;
  preparedAt: string;
};

export const prepareAiAction = (suggestionKey: string, province?: string) =>
  apiPost<PreparedAiAction>('/ai/actions/prepare', { suggestionKey, ...(province ? { province } : {}) });

export const aiPrefillState = (locationState: unknown, type: PreparedAiAction['action']['type']) => {
  const state = locationState && typeof locationState === 'object' ? locationState as {
    aiSuggestedAction?: PreparedAiAction['action']; aiReviewFields?: string[];
  } : null;
  return state?.aiSuggestedAction?.type === type ? state : null;
};
