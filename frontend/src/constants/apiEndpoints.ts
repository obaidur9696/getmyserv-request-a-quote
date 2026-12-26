// Paths are relative to NEXT_PUBLIC_API_BASE_URL, which includes /api/v1.
const REQUESTS_PATH = "/requests";

export const API_ENDPOINTS = {
  HEALTH: "/health",
  REQUESTS: REQUESTS_PATH,
  REQUEST_DETAILS: (id: number) => `${REQUESTS_PATH}/${id}`,
} as const;
