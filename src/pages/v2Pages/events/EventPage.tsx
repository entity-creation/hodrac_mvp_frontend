import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CalendarDays, ExternalLink, Globe, MapPin, Ticket } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { eventsApi } from "../../../dataStore/v2Api/eventsApi";
import { isApiError } from "../../../dataStore/v2Api/client";
import EventCard from "../../../components/v2Components/events/EventCard";
import PageSkeleton from "../../../components/v2Components/layout/PageSkeleton";
import { ButtonLink } from "../../../components/v2Components/ui";
import Img from "../../../components/v2Components/ui/Img";
import { usePageMeta } from "../../../utils/v2Utils/seo";
import { friendlyError } from "../../../utils/v2Utils/apiErrors";
import { ROUTES, destinationPath, eventPath } from "../../../utils/v2Utils/routes";
import {
  cardFromEvent, eventPrice, eventWhen, isEventOver, timeZoneLabel,
} from "../../../utils/v2Utils/eventFormat";
import type { EventDto } from "../../../types/events";

type State = { slug: string } & ({ event: EventDto } | { notFound: true } | { error: string });

// Only http(s) links are shown as buttons.
const safeUrl = (u: string | null | undefined) => (u && /^https?:\/\//i.test(u.trim()) ? u.trim() : null);

// /events/:slug. A finished event still loads, with an "ended" banner in place of tickets.
export default function EventPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const [state, setState] = useState<State | null>(null);
  const [more, setMore] = useState<EventDto[]>([]);

  useEffect(() => {
    let cancelled = false;
    eventsApi.bySlug(slug)
      .then(event => {
        if (cancelled) return;
        setState({ slug, event });
        // More coming up in the same city.
        eventsApi.list({ cityId: event.city.id, pageSize: 4 })
          .then(r => { if (!cancelled) setMore(r.items.filter(x => x.id !== event.id).slice(0, 3)); })
          .catch(() => { if (!cancelled) setMore([]); });
      })
      .catch(e => {
        if (cancelled) return;
        setState(isApiError(e, 404) ? { slug, notFound: true } : { slug, error: friendlyError(e, {}, "Couldn't load this event.") });
      });
    return () => { cancelled = true; };
  }, [slug]);

  const current = state?.slug === slug ? state : null;
  const event = current && "event" in current ? current.event : null;

  usePageMeta(event
    ? {
        title: `${event.name}, ${event.city.name}`,
        description: `${eventWhen(event, "long").date} at ${event.venue.name ?? event.city.name}. ${event.description}`.slice(0, 300),
        image: event.imageUrl || event.venue.imageUrl,
        path: eventPath(event.slug),
      }
    : current && "notFound" in current
      ? { title: "Event not found", noindex: true }
      : { title: "Events", noindex: !!current });

  if (!current) return <PageSkeleton />;

  if (!event) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-5 text-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-light text-ink mb-3">
            {"notFound" in current ? "This event isn't available" : "Something went wrong"}
          </h1>
          <p className="text-ink-soft mb-8">{"error" in current ? current.error : "It may have been removed or the link is wrong."}</p>
          <ButtonLink to={ROUTES.PUBLIC.EVENTS} size="lg">See what's on</ButtonLink>
        </div>
      </div>
    );
  }

  const when = eventWhen(event, "long");
  const over = isEventOver(event);
  const image = event.imageUrl || event.venue.imageUrl;
  const ticketUrl = safeUrl(event.ticketUrl);
  const websiteUrl = safeUrl(event.websiteUrl);
  const ig = event.instagramHandle?.replace(/^@/, "").trim();
  const venueName = event.venue.name || event.venue.destinationName;

  return (
    <article className="pb-24">
      <header className="max-w-5xl mx-auto px-5 md:px-8 pt-10">
        <nav aria-label="Breadcrumb" className="text-[11px] font-medium uppercase tracking-[0.25em] text-ink-muted mb-6 flex flex-wrap gap-2">
          <Link to={ROUTES.PUBLIC.EVENTS} className="hover:text-ink">Events</Link>
          <span aria-hidden>/</span>
          <Link to={`${ROUTES.PUBLIC.EVENTS}?city=${encodeURIComponent(event.city.id)}`} className="hover:text-ink">{event.city.name}</Link>
        </nav>
        <h1 className="text-4xl md:text-6xl font-light text-ink leading-[1.04]">{event.name}</h1>
        {event.organiser && <p className="text-lg text-ink-soft mt-4">By {event.organiser}</p>}
      </header>

      {over && (
        <div role="status" className="max-w-5xl mx-auto px-5 md:px-8 mt-8">
          <p className="rounded-2xl border border-line bg-cream-deep px-5 py-4 text-ink">
            This event has ended. <Link to={`${ROUTES.PUBLIC.EVENTS}?city=${encodeURIComponent(event.city.id)}`} className="underline underline-offset-4">See what's coming up in {event.city.name}</Link>.
          </p>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-5 md:px-8 mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-8">
          {image && <Img src={image} alt="" className="w-full aspect-[16/9] object-cover rounded-3xl bg-cream-deep" />}
          {event.description?.trim() && (
            <div className="text-lg text-ink-soft leading-relaxed whitespace-pre-line">{event.description.trim()}</div>
          )}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 self-start">
          <div className="rounded-3xl border border-line bg-white p-6 space-y-5">
            <Detail icon={<CalendarDays className="w-4 h-4" />} label="When">
              <p className="text-ink">{when.date}</p>
              {when.time && <p className="text-ink-soft">{when.time}</p>}
              <p className="text-xs text-ink-muted mt-1">{timeZoneLabel(event.timeZone)}{!event.endsAt ? " · end time not announced" : ""}</p>
            </Detail>

            <Detail icon={<MapPin className="w-4 h-4" />} label="Where">
              {event.venue.destinationId ? (
                <Link to={destinationPath(event.venue.destinationId, event.venue.destinationName)} className="text-ink underline underline-offset-4">
                  {venueName}
                </Link>
              ) : venueName ? <p className="text-ink">{venueName}</p> : null}
              {event.venue.address && <p className="text-ink-soft">{event.venue.address}</p>}
              <p className="text-ink-soft">{event.city.name}</p>
            </Detail>

            <Detail icon={<Ticket className="w-4 h-4" />} label="Price">
              <p className="text-ink">{eventPrice(event)}</p>
              {event.priceNote && <p className="text-sm text-ink-soft">{event.priceNote}</p>}
            </Detail>

            {(!over && ticketUrl) || websiteUrl || ig ? (
              <div className="flex flex-col gap-2 pt-1">
                {!over && ticketUrl && (
                  <a href={ticketUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-ink text-white px-6 py-3 font-medium hover:bg-ink-soft transition-colors">
                    <Ticket className="w-4 h-4" /> {event.isFree ? "Register" : "Get tickets"} <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {websiteUrl && (
                  <a href={websiteUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3 text-ink font-medium hover:border-ink transition-colors">
                    <Globe className="w-4 h-4" /> Website
                  </a>
                )}
                {ig && (
                  <a href={`https://www.instagram.com/${encodeURIComponent(ig)}/`} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3 text-ink font-medium hover:border-ink transition-colors">
                    <FaInstagram className="w-4 h-4" /> @{ig}
                  </a>
                )}
              </div>
            ) : null}
          </div>
          <p className="text-xs text-ink-muted px-2">Details can change. Check with the organiser before you travel.</p>
        </aside>
      </div>

      {more.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 md:px-8 mt-20">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-light text-ink">More in {event.city.name}</h2>
            <Link to={`${ROUTES.PUBLIC.EVENTS}?city=${encodeURIComponent(event.city.id)}`} className="text-sm text-ink-soft hover:text-ink">All events</Link>
          </div>
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {more.map(e => <EventCard key={e.id} event={cardFromEvent(e)} />)}
          </div>
        </section>
      )}
    </article>
  );
}

function Detail({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 text-ink-muted shrink-0">{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-[0.18em] text-ink-muted mb-1">{label}</p>
        {children}
      </div>
    </div>
  );
}
