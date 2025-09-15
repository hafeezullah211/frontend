const BASE = process.env.REACT_APP_API_BASE_URL || "http://localhost:4000";

export type Feedback = {
  _id: string;
  name: string;
  comment: string;
  rating: number;
  createdAt: string;
  updatedAt: string;
};

export type Paginated<T> = {
  data: T[];
  page: number;
  limit: number;
  total: number;
};

export type Metrics = {
  averageRating: number;
  counts: Record<string, number>;
  computedAt: string | null;
};

async function request<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export const Api = {
  listFeedback: (q: { page?: number; limit?: number; rating?: number; name?: string }) =>
    request<Paginated<Feedback>>(
      `/api/feedback?` +
        new URLSearchParams(
          Object.entries(q).reduce((acc, [k, v]) => {
            if (v != null) acc[k] = String(v);
            return acc;
          }, {} as Record<string, string>)
        )
    ),

  createFeedback: (body: { name: string; comment: string; rating: number }) =>
    request<Feedback>(`/api/feedback`, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  updateFeedback: (id: string, body: Partial<Feedback>, method: "PUT" | "PATCH") =>
    request<Feedback>(`/api/feedback/${id}`, {
      method,
      body: JSON.stringify(body),
    }),

  getMetrics: () => request<Metrics>(`/api/metrics`),
};
