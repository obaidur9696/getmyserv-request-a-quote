"use client";

import { listRequests } from "@/services/request.service";
import { useQuery } from "./useQuery";

function loadRequests(category: string, signal: AbortSignal) {
  return listRequests({ category }, signal);
}

export function useRequests(category: string | null = "") {
  const { data, ...state } = useQuery(category === null ? null : category.trim(), loadRequests);
  return {
    ...state,
    requests: data ?? [],
    isEmpty: data?.length === 0 && !state.error && !state.isRefreshing,
  };
}
