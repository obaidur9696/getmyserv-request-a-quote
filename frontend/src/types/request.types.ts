export interface CreateRequestPayload {
  title: string;
  category: string;
  budget: string | number;
  city: string;
}

export interface ListRequestsQuery {
  category?: string;
}

// MySQL DECIMAL amounts are returned as strings to preserve precision.
export interface ServiceRequest {
  id: number;
  title: string;
  category: string;
  budget: string;
  currency: string;
  city: string;
  createdAt: string;
  updatedAt: string;
}

export interface RequestListItem extends ServiceRequest {
  quoteCount: number;
}

export interface Quote {
  id: number;
  providerName: string;
  amount: string;
  message: string | null;
  createdAt: string;
}

export interface RequestDetails extends RequestListItem {
  quotes: Quote[];
}
