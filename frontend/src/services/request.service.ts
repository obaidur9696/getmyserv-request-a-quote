import { API_ENDPOINTS } from "@/constants/apiEndpoints";
import { apiClient } from "@/lib/apiClient";
import type { ApiSuccess } from "@/types/api.types";
import type {
  CreateRequestPayload,
  ListRequestsQuery,
  RequestDetails,
  RequestListItem,
  ServiceRequest,
} from "@/types/request.types";

export async function createRequest(
  payload: CreateRequestPayload,
  signal?: AbortSignal,
): Promise<ServiceRequest> {
  const response = await apiClient.post<ApiSuccess<ServiceRequest>>(
    API_ENDPOINTS.REQUESTS,
    payload,
    { signal },
  );
  return response.data;
}

export async function listRequests(
  { category }: ListRequestsQuery = {},
  signal?: AbortSignal,
): Promise<RequestListItem[]> {
  const response = await apiClient.get<ApiSuccess<RequestListItem[]>>(
    API_ENDPOINTS.REQUESTS,
    { query: { category: category?.trim() || undefined }, signal },
  );
  return response.data;
}

export async function getRequestById(
  id: number,
  signal?: AbortSignal,
): Promise<RequestDetails> {
  const response = await apiClient.get<ApiSuccess<RequestDetails>>(
    API_ENDPOINTS.REQUEST_DETAILS(id),
    { signal },
  );
  return response.data;
}
