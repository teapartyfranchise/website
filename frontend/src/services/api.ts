const apiBase = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1').replace(/\/$/, '');

export interface HealthResponse {
  status: 'ok';
  service: string;
}

export async function getHealth(signal?: AbortSignal): Promise<HealthResponse> {
  const response = await fetch(apiBase + '/health', {
    headers: { Accept: 'application/json' },
    signal,
  });
  if (!response.ok) throw new Error('API health request failed');
  return response.json() as Promise<HealthResponse>;
}
