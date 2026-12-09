import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { eventsApi } from "../../../dataStore/v2Api/eventsApi";
import EventCard from "../../../components/v2Components/events/EventCard";
import { EmptyState } from "../../../components/v2Components/ui";
import { usePageMeta } from "../../../utils/v2Utils/seo";
import { STATIC_PAGE_META } from "../../../utils/v2Utils/pageMeta";
import { friendlyError } from "../../../utils/v2Utils/apiErrors";
import {
  EVENT_PRESETS, cardFromEvent, presetRange, timeZoneLabel, type EventPreset,
} from "../../../utils/v2Utils/eventFormat";
import type { EventCity, EventsPaged } from "../../../types/events";

const PAGE_SIZE = 18;

const isPreset = (v: string | null): v is EventPreset => !!v && (EVENT_PRESETS as readonly string[]).includes(v);

// /events?when=weekend|festive|nye|detty&city=<cityId>&page=2
// "Detty December" is just 1 Dec – 2 Jan in Lagos.
export default function EventsListPage() {
  const [params, setParams] = useSearchParams();
  const when = isPreset(params.get("when")) ? (params.get("when") as EventPreset) : null;
  const cityId = params.get("city") ?? "";
  const page = Math.max(1, Number(params.get("page")) || 1);
  const range = when ? presetRange(when) : null;
  const key = `${when ?? ""}|${cityId}|${page}`;

  const [result, setResult] = useState<{ key: string; data?: EventsPaged; error?: string } | null>(null);
  const [cities, setCities] = useState<EventCity[]>([]);

  useEffect(() => {
    let cancelled = false;
    eventsApi.list({ cityId: cityId || undefined, from: range?.from, to: range?.to, page, pageSize: PAGE_SIZE })
      .then(data => { if (!cancelled) setResult({ key, data }); })
      .catch(e => { if (!cancelled) setResult({ key, error: friendlyError(e, {}, "Couldn't load events.") }); });
    return () => { cancelled = true; };
    // range is derived from `when`, which is in key
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // City filter: the cities that have upcoming events.
  useEffect(() => {
    eventsApi.list({ pageSize: 50 })
      .then(r => {
        const seen = new Map<string, EventCity>();
        for (const e of r.items) if (e.city?.id && !seen.has(e.city.id)) seen.set(e.city.id, e.city);
        setCities([...seen.values()].sort((a, b) => a.name.localeCompare(b.name)));
      })
      .catch(() => setCities([]));
  }, []);

  const lagos = useMemo(() => cities.find(c => c.name.trim().toLowerCase() === "lagos"), [cities]);
  const cityName = cities.find(c => c.id === cityId)?.name;

  const update = (next: { when?: EventPreset | null; city?: string; page?: number }) => {
    const n = new URLSearchParams(params);
    const set = (k: string, v: string | null | undefined) => (v ? n.set(k, v) : n.delete(k));
    if ("when" in next) set("when", next.when ?? null);
    if ("city" in next) set("city", next.city);
    set("page", next.page && next.page > 1 ? String(next.page) : null);
    setParams(n, { replace: false });
  };

  const choosePreset = (p: EventPreset | null) => {
    if (p === when) return update({ when: null });
    // Detty December is a Lagos thing: pick Lagos unless a city is already chosen.
    if (p === "detty" && !cityId && lagos) return update({ when: p, city: lagos.id });
    update({ when: p });
  };

  const title = when === "detty" && cityName === "Lagos" ? "Detty December in Lagos"
    : `${range ? range.label : "What's on"}${cityName ? ` in ${cityName}` : ""}`;

  usePageMeta(when || cityId
    ? { title: `${title} · Events`, description: STATIC_PAGE_META["/events"].description, path: "/events" }
    : { ...STATIC_PAGE_META["/events"], path: "/events" });

  const current = result?.key === key ? result : null;
  const items = current?.data?.items ?? [];
  const totalPages = current?.data?.totalPages ?? 1;
  const total = current?.data?.totalCount ?? 0;

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 pt-10 pb-24">
      <header className="max-w-3xl mb-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-ink-muted mb-4">Events</p>
        <h1 className="text-4xl md:text-6xl font-light text-ink leading-[1.02]">{title}</h1>
        <p className="text-lg text-ink-soft mt-4">
          {range ? range.hint : "Concerts, festivals, food and nightlife coming up, with dates, prices and where to get tickets."}
        </p>
      </header>

      <div className="flex flex-col gap-4 mb-10">
        <nav aria-label="When" className="flex flex-wrap gap-2">
          <Chip active={!when} onClick={() => choosePreset(null)}>Anytime</Chip>
          {EVENT_PRESETS.map(p => (
            <Chip key={p} active={when === p} onClick={() => choosePreset(p)}>{presetRange(p).label}</Chip>
          ))}
        </nav>
        {cities.length > 1 && (
          <label className="inline-flex items-center gap-3 text-sm text-ink-soft">
            City
            <select value={cityId} onChange={e => update({ city: e.target.value })}
              className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink focus:outline-none focus:border-ink">
              <option value="">All cities</option>
              {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
        )}
      </div>

      {!current ? (
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="motion-safe:animate-pulse">
              <div className="aspect-[4/3] rounded-3xl bg-cream-deep" />
              <div className="h-4 rounded bg-cream-deep mt-4 w-2/5" />
              <div className="h-5 rounded bg-cream-deep mt-3 w-4/5" />
            </div>
          ))}
        </div>
      ) : current.error ? (
        <p className="text-ink-soft">{current.error}</p>
      ) : items.length === 0 ? (
        <EmptyState emoji="🎟️" title="No events here yet"
          subtitle={when || cityId ? "Try other dates or another city." : "Check back soon."} />
      ) : (
        <>
          <p className="text-sm text-ink-muted mb-6">
            {total} event{total === 1 ? "" : "s"}
            {new Set(items.map(i => i.timeZone)).size === 1 && ` · times in ${timeZoneLabel(items[0].timeZone)}`}
          </p>
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {items.map(e => <EventCard key={e.id} event={cardFromEvent(e)} />)}
          </div>
          {totalPages > 1 && (
            <nav aria-label="Pages" className="flex items-center justify-between mt-16 pt-8 border-t border-line text-sm">
              {page > 1 ? <PageLink params={params} page={page - 1}><ArrowLeft className="w-4 h-4" /> Sooner</PageLink> : <span />}
              <span className="text-ink-muted">Page {page} of {totalPages}</span>
              {page < totalPages ? <PageLink params={params} page={page + 1}>Later <ArrowRight className="w-4 h-4" /></PageLink> : <span />}
            </nav>
          )}
        </>
      )}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${active ? "bg-ink text-white border-ink" : "border-line text-ink hover:border-ink"}`}>
      {children}
    </button>
  );
}

function PageLink({ params, page, children }: { params: URLSearchParams; page: number; children: React.ReactNode }) {
  const n = new URLSearchParams(params);
  if (page <= 1) n.delete("page"); else n.set("page", String(page));
  const q = n.toString();
  return <Link to={q ? `/events?${q}` : "/events"} className="inline-flex items-center gap-2 text-ink hover:underline">{children}</Link>;
}
