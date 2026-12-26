"use client";

import { useCallback, useEffect, useState } from "react";
import { ApiError } from "@/lib/apiClient";

type QueryResult<Key, Data> = {
  key: Key;
  revision: number;
  data: Data | null;
  error: ApiError | null;
};

// A null key pauses the query. Keep the loader stable between renders.
export function useQuery<Key extends string | number, Data>(
  key: Key | null,
  load: (key: Key, signal: AbortSignal) => Promise<Data>,
) {
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<QueryResult<Key, Data> | null>(null);
  const refetch = useCallback(() => setRevision((value) => value + 1), []);

  // Discard old results when closing a modal or switching filters.
  if (result && result.key !== key) setResult(null);

  useEffect(() => {
    if (key === null) return;

    const controller = new AbortController();
    const { signal } = controller;

    async function run(activeKey: Key) {
      try {
        const data = await load(activeKey, signal);
        if (!signal.aborted) {
          setResult({ key: activeKey, revision, data, error: null });
        }
      } catch (cause) {
        if (signal.aborted) return;
        const error = cause instanceof ApiError
          ? cause
          : new ApiError("Unable to load requests. Please try again.", 0);
        setResult((previous) => ({
          key: activeKey,
          revision,
          data: previous?.key === activeKey ? previous.data : null,
          error,
        }));
      }
    }

    void run(key);
    return () => controller.abort();
  }, [key, load, revision]);

  // Keep existing data during a refresh, never across different keys.
  const current = result?.key === key ? result : null;
  const pending = key !== null && current?.revision !== revision;
  const data = current?.data ?? null;

  return {
    data,
    error: pending ? null : current?.error ?? null,
    isLoading: pending && data === null,
    isRefreshing: pending && data !== null,
    refetch,
  };
}
