import { Link } from "react-router-dom";
import { CalendarDays, MapPin, Ticket } from "lucide-react";
import Img from "../ui/Img";
import { eventPath } from "../../../utils/v2Utils/routes";
import { eventBadge, eventWhen, type EventCardData } from "../../../utils/v2Utils/eventFormat";

// One event card, used on /events, destination pages and blog posts.
//   tile: photo on top (lists and grids)
//   row:  small picture beside the text (inside articles and side lists)
export default function EventCard({ event: e, layout = "tile" }: { event: EventCardData; layout?: "tile" | "row" }) {
  const when = eventWhen(e, "short");
  const badge = eventBadge(e);

  if (layout === "row") {
    return (
      <Link to={eventPath(e.slug)}
        className="not-prose flex gap-4 rounded-2xl border border-line bg-white p-3 hover:border-ink transition-colors">
        {e.imageUrl ? (
          <Img src={e.imageUrl} alt="" loading="lazy" className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl bg-cream-deep object-cover" />
        ) : (
          <DateBlock day={badge.day} month={badge.month} className="w-24 h-24 sm:w-28 sm:h-28" />
        )}
        <div className="min-w-0 py-1">
          <p className="text-[11px] uppercase tracking-[0.15em] text-ink-muted">Event{e.price ? ` · ${e.price}` : ""}</p>
          <p className="text-lg text-ink leading-snug">{e.name}</p>
          <p className="text-xs text-ink-soft flex items-center gap-1 mt-1">
            <CalendarDays className="w-3 h-3 shrink-0" /> {when.date}{when.time && !when.multiDay ? ` · ${when.time}` : ""}
          </p>
          {e.place && <p className="text-xs text-ink-muted flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3 shrink-0" /> {e.place}</p>}
        </div>
      </Link>
    );
  }

  return (
    <article className="group">
      <Link to={eventPath(e.slug)} className="block">
        <div className="relative overflow-hidden rounded-3xl bg-cream-deep aspect-[4/3]">
          {e.imageUrl ? (
            <Img src={e.imageUrl} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          ) : (
            <div className="w-full h-full flex items-center justify-center"><CalendarDays className="w-10 h-10 text-ink-muted" strokeWidth={1.25} /></div>
          )}
          <DateBlock day={badge.day} month={badge.month} className="absolute top-3 left-3 w-14 h-14 shadow-sm" />
        </div>
        <div className="pt-4">
          <p className="text-xs text-ink-muted">{when.date}{when.time && !when.multiDay ? ` · ${when.time}` : ""}</p>
          <h3 className="font-display text-xl font-light text-ink leading-snug mt-1.5 group-hover:underline underline-offset-4 decoration-1">{e.name}</h3>
          {e.place && <p className="text-sm text-ink-soft mt-1.5 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 shrink-0" /> <span className="truncate">{e.place}</span></p>}
          {e.price && <p className="text-sm text-ink mt-1 flex items-center gap-1"><Ticket className="w-3.5 h-3.5 shrink-0" /> {e.price}</p>}
        </div>
      </Link>
    </article>
  );
}

function DateBlock({ day, month, className = "" }: { day: string; month: string; className?: string }) {
  return (
    <div className={`shrink-0 rounded-xl bg-white border border-line flex flex-col items-center justify-center leading-none ${className}`} aria-hidden>
      <span className="text-[10px] uppercase tracking-[0.15em] text-ink-muted">{month}</span>
      <span className="font-display text-2xl text-ink mt-1">{day}</span>
    </div>
  );
}
