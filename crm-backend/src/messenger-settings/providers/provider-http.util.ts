export async function readJsonResponse(response: Response) {
  return response.json().catch(() => null);
}

export function remoteError(data: any, fallback: string) {
  return (
    String(
      data?.description ||
        data?.message ||
        data?.error ||
        data?.error_data?.message ||
        '',
    ).trim() || fallback
  );
}

export function parseStartCommand(text: unknown) {
  const value = String(text || '').trim();

  const match = value.match(
    /^\/start(?:@[A-Za-z0-9_]+)?(?:\s+|=)([A-Za-z0-9_-]{8,64})$/i,
  );

  return match?.[1] || null;
}
