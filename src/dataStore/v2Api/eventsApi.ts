// Public event endpoints (no sign-in). Only published events are returned.
import { http } from "./client";
import type { EventDto, EventsPaged, EventsQuery } from "../../types/events";

const qs = (params: Record<string, unknown>) => {
  const q = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v]) => `${k}=${encodeURIComponent(String(v))}`)
    .join("&");
  return q ? `?${q}` : "";
};

export const eventsApi = {
  // Soonest first. By default only events that haven't finished.
  list: (q: EventsQuery = {}) => http.get<EventsPaged>(`/api/events${qs({ ...q })}`),
  // A finished event still loads by slug. 404 = missing or unpublished.
  bySlug: (slug: string) => http.get<EventDto>(`/api/events/slug/${encodeURIComponent(slug)}`),
};
