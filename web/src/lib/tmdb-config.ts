const token = process.env.TMDB_ACCESS_TOKEN;
const apiKey = process.env.TMDB_API_KEY;

export const TMDB_LANGUAGE = process.env.TMDB_LANGUAGE || "fa-IR";

export function hasCredentials(): boolean {
  return Boolean(token || apiKey);
}

export function getAuthHeaders(): HeadersInit {
  if (token) {
    return { Authorization: `Bearer ${token.trim()}`, accept: "application/json" };
  }
  return { accept: "application/json" };
}

export function getApiKeyQuery(): string {
  return apiKey ? `&api_key=${apiKey.trim()}` : "";
}
