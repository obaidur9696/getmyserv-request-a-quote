"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError } from "@/lib/apiClient";
import { createRequest } from "@/services/request.service";
import type { CreateRequestPayload, ServiceRequest } from "@/types/request.types";

type CreateState = {
  isSubmitting: boolean;
  createdRequest: ServiceRequest | null;
  error: ApiError | null;
};

const initialState: CreateState = {
  isSubmitting: false,
  createdRequest: null,
  error: null,
};

export function useCreateRequest() {
  const [state, setState] = useState(initialState);
  const active = useRef<AbortController | null>(null);

  useEffect(() => () => active.current?.abort(), []);

  const reset = useCallback(() => {
    if (!active.current) setState(initialState);
  }, []);

  const submit = useCallback(async (payload: CreateRequestPayload) => {
    // A ref blocks a second click even before React renders the disabled button.
    if (active.current) return null;
    const controller = new AbortController();
    active.current = controller;
    setState({ ...initialState, isSubmitting: true });

    try {
      const createdRequest = await createRequest(payload, controller.signal);
      if (controller.signal.aborted) return null;
      setState({ ...initialState, createdRequest });
      return createdRequest;
    } catch (cause) {
      if (controller.signal.aborted) return null;
      const error = cause instanceof ApiError
        ? cause
        : new ApiError("Unable to create the request. Please try again.", 0);
      setState({ ...initialState, error });
      return null;
    } finally {
      active.current = null;
    }
  }, []);

  return {
    ...state,
    fieldErrors: state.error?.errors ?? [],
    isSuccess: state.createdRequest !== null,
    submit,
    reset,
  };
}
