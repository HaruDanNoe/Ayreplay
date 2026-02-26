export const API_BASE = "http://localhost/timelogger/api";

export async function apiPost(endpoint: string) {
  try {
    const res = await fetch(`${API_BASE}/${endpoint}`, {
      method: "POST",
    });
    const text = await res.text();
    return text ? JSON.parse(text) : {};
  } catch {
    return { error: "Backend unavailable" };
  }
}

export async function apiGet(endpoint: string) {
  try {
    const res = await fetch(`${API_BASE}/${endpoint}`);
    const text = await res.text();
    return text ? JSON.parse(text) : {};
  } catch {
    return {};
  }
}
