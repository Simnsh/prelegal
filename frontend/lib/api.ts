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

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface NDAFields {
  purpose?: string | null;
  effectiveDate?: string | null;
  mndaTermType?: 'expires' | 'until_terminated' | null;
  mndaTermYears?: string | null;
  confidentialityType?: 'years' | 'perpetuity' | null;
  confidentialityYears?: string | null;
  governingLaw?: string | null;
  jurisdiction?: string | null;
  modifications?: string | null;
  party1Company?: string | null;
  party1Name?: string | null;
  party1Title?: string | null;
  party1Address?: string | null;
  party2Company?: string | null;
  party2Name?: string | null;
  party2Title?: string | null;
  party2Address?: string | null;
}

export interface ChatResponse {
  reply: string;
  fields: NDAFields;
}

export async function sendChatMessage(messages: ChatMessage[]): Promise<ChatResponse> {
  return apiFetch<ChatResponse>('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ messages }),
  });
}
