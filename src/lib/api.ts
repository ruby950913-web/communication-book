// In-memory Bearer token store (never persisted in localStorage/sessionStorage)
let staffTokenMemory: string | null = null;
let familyTokenMemory: string | null = null;

export function setStaffToken(token: string | null): void {
  staffTokenMemory = token;
}

export function getStaffToken(): string | null {
  return staffTokenMemory;
}

export function setFamilyToken(token: string | null): void {
  familyTokenMemory = token;
}

export function getFamilyToken(): string | null {
  return familyTokenMemory;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  line_push_sent?: {
    recipient_elder_id: number;
    channel: string;
    target: string;
    preview: string;
    timestamp: string;
  };
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  authScope: 'staff' | 'family' | 'none' = 'none'
): Promise<ApiResponse<T>> {
  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && options.body && typeof options.body === 'string') {
    headers.set('Content-Type', 'application/json');
  }

  const token =
    authScope === 'staff' ? staffTokenMemory : authScope === 'family' ? familyTokenMemory : null;
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(path, {
    ...options,
    headers,
  });

  const payload = (await res.json().catch(() => ({
    success: false,
    error: `HTTP ${res.status}`,
  }))) as ApiResponse<T>;

  if (!res.ok && !payload.error) {
    payload.error = `操作失敗 (${res.status})`;
  }
  return payload;
}
