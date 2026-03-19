const API_BASE_URL = process.env.NEXT_PUBLIC_INSTAGRAM_API_BASE_URL || 'https://mini-instagram-api.mistcloud.workers.dev/api';
const API_KEY = process.env.NEXT_PUBLIC_INSTAGRAM_API_KEY || 'ivapikey123';

export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  
  if (!(options.body instanceof FormData)) {
    headers.set('Content-Type', 'multipart/form-data');
  }
  
  headers.set('x-api-key', API_KEY);

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API Error: ${response.status}`);
  }

  return response.json();
}
