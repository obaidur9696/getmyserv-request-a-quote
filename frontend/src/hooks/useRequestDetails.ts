"use client";

import { getRequestById } from "@/services/request.service";
import { useQuery } from "./useQuery";

export function useRequestDetails(requestId: number | null) {
  const { data, ...state } = useQuery(requestId, getRequestById);
  return { ...state, request: data };
}
