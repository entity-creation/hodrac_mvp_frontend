// Events (GET /api/events…). Times are UTC ISO strings; always show them in
// the event's own timeZone. Prices are kobo: null = unknown, 0 = free.

export interface EventVenue {
  destinationId: string | null;   // set when the venue is a Hodrac destination
  destinationName: string | null;
  name: string | null;            // falls back to the destination name
  address: string | null;
  imageUrl: string | null;        // the destination's photo: a fallback when the event has none
}

export interface EventCity { id: string; name: string }

export interface EventDto {
  id: string;
  name: string;
  slug: string;
  description: string;
  organiser: string | null;
  startsAt: string;
  endsAt: string | null;          // null = end time not announced
  timeZone: string;               // IANA, e.g. "Africa/Lagos"
  venue: EventVenue;
  city: EventCity;
  ticketUrl: string | null;
  priceMinKobo: number | null;
  priceMaxKobo: number | null;
  currency: string;               // "NGN"
  priceNote: string | null;
  isFree: boolean;
  instagramHandle: string | null; // no "@"
  websiteUrl: string | null;
  imageUrl: string | null;
}

// The compact form on destination detail (upcomingEvents). No time zone,
// venue or image.
export interface EventSummary {
  id: string;
  name: string;
  slug: string;
  startsAt: string;
  endsAt: string | null;
  isFree: boolean;
  priceMinKobo: number | null;
}

export interface EventsPaged { page: number; pageSize: number; totalCount: number; totalPages: number; items: EventDto[] }

export interface EventsQuery {
  cityId?: string;
  city?: string;          // city name, case-insensitive (alternative to cityId)
  destinationId?: string;
  from?: string;          // ISO; events overlapping [from, to]
  to?: string;
  upcoming?: boolean;     // default true: only events not yet finished
  page?: number;
  pageSize?: number;      // max 50
}
