import type { Content } from "@/content/site";

/**
 * Festive season card: closing days + the New Year's Eve buffet.
 * Rendered as real markup (not an image) so it stays crisp on every screen,
 * reflows on phones and reads correctly for screen readers.
 */

function TreeIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 7.5 9h2.6L6.5 14.5h3.2L6 20h12l-3.7-5.5h3.2L13.9 9h2.6L12 3Z" />
      <path d="M11 20v2h2v-2" />
    </svg>
  );
}

function SparkIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.5 13.9 8l5.6 1.9-5.6 1.9L12 17.4 10.1 11.8 4.5 9.9 10.1 8 12 2.5Z" />
      <path d="M18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2ZM5 3l.5 1.5L7 5l-1.5.5L5 7l-.5-1.5L3 5l1.5-.5L5 3Z" />
    </svg>
  );
}

export function FestiveCard({
  site,
  compact = false,
  alt,
}: {
  site: Content;
  compact?: boolean;
  /** Second language, for the bilingual language gate. */
  alt?: Content;
}) {
  const { closure, nye, openOtherDays } = site.hours;
  const a = alt?.hours;
  if (!closure && !nye) return null;

  // muted second-language line
  const Alt = ({ children }: { children?: string }) =>
    children ? <span className="mt-0.5 block text-[13px] font-normal text-muted">{children}</span> : null;

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-[rgba(201,162,75,0.4)] bg-[rgba(12,11,9,0.96)] shadow-2xl shadow-black/60 ${
        compact ? "" : "mx-auto max-w-xl"
      }`}
    >
      {/* gold header rule */}
      <div aria-hidden className="h-[3px] w-full bg-gradient-to-r from-transparent via-[#e3c77e] to-transparent" />

      <div className="space-y-5 p-6 sm:p-7">
        {/* closing days */}
        {closure && (
          <div className="flex items-start gap-3.5">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(201,162,75,0.35)] bg-[rgba(201,162,75,0.1)] text-gold-soft">
              <TreeIcon />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                {a?.closure && a.closure.title !== closure.title
                  ? `${closure.title} · ${a.closure.title}`
                  : closure.title}
              </p>
              <p className="mt-0.5 font-serif text-xl font-semibold leading-snug text-cream">
                {closure.text}
                <Alt>{a?.closure?.text}</Alt>
              </p>
            </div>
          </div>
        )}

        {/* New Year's Eve offer */}
        {nye && (
          <div className="rounded-xl border border-[rgba(201,162,75,0.3)] bg-[rgba(201,162,75,0.07)] p-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              <SparkIcon className="h-5 w-5 shrink-0 text-gold-soft" />
              <span className="whitespace-nowrap rounded-full bg-[rgba(201,162,75,0.18)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-soft">
                {a?.nye && a.nye.badge !== nye.badge ? `${nye.badge} · ${a.nye.badge}` : nye.badge}
              </span>
              <span className="text-sm text-muted">{nye.date}</span>
            </div>

            <p className="mt-3 font-serif text-xl font-semibold text-cream">
              {nye.title}
              <Alt>{a?.nye?.title}</Alt>
            </p>

            <p className="mt-3 flex items-baseline gap-1.5">
              <span
                className="tabular font-serif text-5xl font-bold text-gold-soft"
                style={{ textShadow: "0 0 28px rgba(201,162,75,0.4)" }}
              >
                {nye.price}
              </span>
              <span className="text-xl font-semibold text-gold">Ft</span>
              <span className="ml-1 text-sm text-muted">{nye.priceNote}</span>
            </p>

            <ul className="mt-3 space-y-1.5 text-sm">
              <li className="flex gap-2.5 text-cream/90">
                <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold/70" />
                <span>
                  {nye.includes}
                  <Alt>{a?.nye?.includes}</Alt>
                </span>
              </li>
              <li className="flex gap-2.5 text-cream/90">
                <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold/70" />
                <span className="tabular">{nye.time}</span>
              </li>
            </ul>
          </div>
        )}

        {openOtherDays && (
          <p className="text-center text-xs text-muted/80">
            {a?.openOtherDays && a.openOtherDays !== openOtherDays
              ? `${openOtherDays} · ${a.openOtherDays}`
              : openOtherDays}
          </p>
        )}
      </div>
    </div>
  );
}
