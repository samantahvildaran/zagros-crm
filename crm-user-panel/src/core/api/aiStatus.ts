import { apiGet, getAccessToken } from './apiClient';

export type AiStatus = {
  enabled: boolean;
  walletRequired?: boolean;
  disabledReason?: string | null;
  model?: string;
  maxMessageCharacters?: number;
};
let cached: { token: string; expiresAt: number; value: AiStatus } | undefined;
let pending: { token: string; promise: Promise<AiStatus> } | undefined;

/** Share the capability request across AI cards and React StrictMode mounts. */
export function getAiStatus(): Promise<AiStatus> {
  const token = getAccessToken() || '';
  if (cached?.token === token && cached.expiresAt > Date.now()) return Promise.resolve(cached.value);
  if (pending?.token === token) return pending.promise;
  const promise = apiGet<AiStatus>('/ai/status')
    .then((value) => ({ ...value, enabled: value?.enabled === true }))
    .catch(() => ({ enabled: false }))
    .then((value) => {
      cached = { token, expiresAt: Date.now() + 30_000, value };
      return value;
    })
    .finally(() => { if (pending?.promise === promise) pending = undefined; });
  pending = { token, promise };
  return promise;
}
