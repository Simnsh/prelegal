import { getToken, clearToken } from './auth';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? '';

interface TokenResponse {
  access_token: string;
  token_type: string;
  user_email: string;
}

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (res.status === 401) {
    clearToken();
    if (typeof window !== 'undefined') {
      window.location.href = '/sign-in/';
    }
    throw new Error('Unauthorized');
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Request failed' }));
    throw new Error(err.detail ?? 'Request failed');
  }

  return res.json();
}

export async function signUp(email: string, password: string): Promise<TokenResponse> {
  return apiFetch<TokenResponse>('/api/auth/sign-up', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function signIn(email: string, password: string): Promise<TokenResponse> {
  return apiFetch<TokenResponse>('/api/auth/sign-in', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}
