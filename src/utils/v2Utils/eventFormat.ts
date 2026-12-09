// Formatting for events. Times always show in the event's own time zone, never
// the browser's: someone abroad planning a trip still sees Lagos time.
import type { BlogEventCard } from "../../types/blog";
import type { EventDto, EventSummary } from "../../types/events";

// The backend's default; also used for the compact destination list, which
// doesn't carry a time zone.
export const DEFAULT_EVENT_TZ = "Africa/Lagos";

type Timed = { startsAt: string; endsAt: string | null; timeZone?: string | null };

function formatter(timeZone: string | null | undefined, opts: Intl.DateTimeFormatOptions) {
  try {
    return new Intl.DateTimeFormat("en-NG", { ...opts, timeZone: timeZone || DEFAULT_EVENT_TZ });
  } catch {
    return new Intl.DateTimeFormat("en-NG", { ...opts, timeZone: DEFAULT_EVENT_TZ }); // unknown zone
  }
}

// h12 so midnight reads "12:00 am", not "0:00 am".
const TIME: Intl.DateTimeFormatOptions = { hour: "numeric", minute: "2-digit", hourCycle: "h12" };
const DATE_LONG: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
const DATE_SHORT: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short" };
const DAY_KEY: Intl.DateTimeFormatOptions = { year: "numeric", month: "2-digit", day: "2-digit" };

function range(f: Intl.DateTimeFormat, a: Date, b: Date) {
  try { return f.formatRange(a, b); } catch { return `${f.format(a)} – ${f.format(b)}`; }
}

// { date, time } for an event:
//   no end time   → start date, start time
//   ends same day → start date, "8:00 pm – 11:00 pm"
//   multi-day     → "Sat 20 – Fri 26 Dec", "Starts 4:00 pm"
export function eventWhen(e: Timed, style: "long" | "short" = "short"): { date: string; time: string | null; multiDay: boolean } {
  const tz = e.timeZone;
  const start = new Date(e.startsAt);
  const end = e.endsAt ? new Date(e.endsAt) : null;
  const dateF = formatter(tz, style === "long" ? DATE_LONG : DATE_SHORT);
  const timeF = formatter(tz, TIME);
  const dayF = formatter(tz, DAY_KEY);

  if (!end || end <= start) return { date: dateF.format(start), time: timeF.format(start), multiDay: false };
  if (dayF.format(start) === dayF.format(end)) {
    return { date: dateF.format(start), time: range(timeF, start, end), multiDay: false };
  }
  // A night out (8 pm – 2 am) is one evening, not a two-day event.
  if (end.getTime() - start.getTime() < 24 * 3_600_000) {
    return { date: dateF.format(start), time: `${timeF.format(start)} – ${timeF.format(end)} (next day)`, multiDay: false };
  }
  return { date: range(dateF, start, end), time: `Starts ${timeF.format(start)}`, multiDay: true };
}

// "Lagos time (WAT)"
export function timeZoneLabel(timeZone?: string | null) {
  const tz = timeZone || DEFAULT_EVENT_TZ;
  const city = tz.split("/").pop()?.replace(/_/g, " ") ?? tz;
  const abbr = formatter(tz, { timeZoneName: "short" }).formatToParts(new Date()).find(p => p.type === "timeZoneName")?.value;
  return abbr && !abbr.startsWith("GMT") ? `${city} time (${abbr})` : `${city} time`;
}

// Day of the month and short month for a date badge, in the event's zone.
export function eventBadge(e: Timed) {
  const d = new Date(e.startsAt);
  return {
    day: formatter(e.timeZone, { day: "numeric" }).format(d),
    month: formatter(e.timeZone, { month: "short" }).format(d),
  };
}

// Finished? Matches the backend's rule ((endsAt ?? startsAt) has passed),
// except that an event with no announced end counts as running until the
// end of its start day, so its page doesn't say "ended" an hour in.
export function isEventOver(e: Timed, now = new Date()) {
  if (e.endsAt) return new Date(e.endsAt) < now;
  const dayF = formatter(e.timeZone, DAY_KEY);
  const start = new Date(e.startsAt);
  return start < now && dayF.format(start) !== dayF.format(now);
}

// ─── Price ────────────────────────────────────────────────────────────────────

function money(kobo: number, currency = "NGN") {
  try {
    return new Intl.NumberFormat("en-NG", { style: "currency", currency, minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(kobo / 100);
  } catch {
    return `${currency} ${(kobo / 100).toLocaleString("en-NG")}`;
  }
}

// Free · ₦20,000 · ₦20,000 – ₦150,000 · From ₦20,000 · Price TBA
export function eventPrice(e: { isFree: boolean; priceMinKobo: number | null; priceMaxKobo?: number | null; currency?: string }) {
  if (e.isFree) return "Free";
  const min = e.priceMinKobo;
  const max = e.priceMaxKobo ?? null;
  const cur = e.currency || "NGN";
  if (min == null && max == null) return "Price TBA";
  if (min != null && max != null) return min === max ? money(min, cur) : `${money(min, cur)} – ${money(max, cur)}`;
  if (min != null) return `From ${money(min, cur)}`;
  return money(max!, cur);
}

// ─── One shape for every event card ───────────────────────────────────────────

export interface EventCardData {
  slug: string;
  name: string;
  startsAt: string;
  endsAt: string | null;
  timeZone: string;
  place: string | null;
  price: string | null;
  imageUrl: string | null;
}

const joinPlace = (...parts: (string | null | undefined)[]) =>
  [...new Set(parts.map(p => p?.trim()).filter(Boolean))].join(", ") || null;

export const cardFromEvent = (e: EventDto): EventCardData => ({
  slug: e.slug, name: e.name, startsAt: e.startsAt, endsAt: e.endsAt, timeZone: e.timeZone,
  place: joinPlace(e.venue?.name, e.city?.name),
  price: eventPrice(e),
  imageUrl: e.imageUrl || e.venue?.imageUrl || null,
});

// Blog cards only say whether it's free.
export const cardFromBlogEvent = (e: BlogEventCard): EventCardData => ({
  slug: e.slug, name: e.name, startsAt: e.startsAt, endsAt: e.endsAt, timeZone: e.timeZone,
  place: joinPlace(e.venueName, e.city),
  price: e.isFree ? "Free" : null,
  imageUrl: e.imageUrl,
});

// Destination pages: the compact form, at that destination.
export const cardFromSummary = (e: EventSummary, placeName?: string): EventCardData => ({
  slug: e.slug, name: e.name, startsAt: e.startsAt, endsAt: e.endsAt, timeZone: DEFAULT_EVENT_TZ,
  place: placeName ?? null,
  price: e.isFree ? "Free" : e.priceMinKobo != null ? `From ${money(e.priceMinKobo)}` : null,
  imageUrl: null,
});

// ─── Date presets for the list (in Lagos time, WAT = UTC+1 all year) ──────────

export const EVENT_PRESETS = ["weekend", "festive", "nye", "detty"] as const;
export type EventPreset = (typeof EVENT_PRESETS)[number];

const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
const watStart = (day: string) => `${day}T00:00:00+01:00`;
const watEnd = (day: string) => `${day}T23:59:59+01:00`;

// Today's calendar date in Lagos, as a UTC-midnight Date for date arithmetic.
function lagosToday(now: Date) {
  const [y, m, d] = formatter(DEFAULT_EVENT_TZ, DAY_KEY).formatToParts(now)
    .filter(p => p.type === "year" || p.type === "month" || p.type === "day")
    .sort((a, b) => ["year", "month", "day"].indexOf(a.type) - ["year", "month", "day"].indexOf(b.type))
    .map(p => Number(p.value));
  return new Date(Date.UTC(y, m - 1, d));
}

const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000);

export function presetRange(p: EventPreset, now = new Date()): { from: string; to: string; label: string; hint: string } {
  const today = lagosToday(now);
  // The festive season runs into 2 January, so early January still means last December.
  const season = today.getUTCMonth() === 0 && today.getUTCDate() <= 2 ? today.getUTCFullYear() - 1 : today.getUTCFullYear();
  switch (p) {
    case "weekend": {
      const dow = today.getUTCDay(); // 0 Sun … 6 Sat
      const friday = dow === 6 ? addDays(today, -1) : dow === 0 ? addDays(today, -2) : addDays(today, (5 - dow + 7) % 7);
      const sunday = addDays(friday, 2);
      return { from: watStart(ymd(friday)), to: watEnd(ymd(sunday)), label: "This weekend", hint: "Friday to Sunday" };
    }
    case "festive":
      return { from: watStart(`${season}-12-20`), to: watEnd(`${season}-12-26`), label: "Festival week", hint: "20–26 December" };
    case "nye":
      return { from: watStart(`${season}-12-31`), to: watEnd(`${season + 1}-01-01`), label: "New Year's Eve", hint: "31 December – 1 January" };
    case "detty":
      return { from: watStart(`${season}-12-01`), to: watEnd(`${season + 1}-01-02`), label: "Detty December", hint: "Lagos, 1 December – 2 January" };
  }
}
