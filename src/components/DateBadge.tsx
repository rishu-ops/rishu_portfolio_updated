const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** "Nov 2025" → months since year 0; null if it isn't a "Mon YYYY" date. */
function toMonths(part: string): number | null {
  const m = part.trim().match(/^([A-Za-z]{3})[A-Za-z]*\.?\s+(\d{4})$/);
  if (!m) return null;
  const idx = MONTHS.indexOf(m[1].toLowerCase());
  return idx < 0 ? null : Number(m[2]) * 12 + idx;
}

/** "Nov 2025 — June 2026" → "8 mos" (inclusive, LinkedIn-style). Null when it can't be worked out. */
export function durationLabel(range: string): string | null {
  const [from, to] = range.split(/\s*[—–-]\s*/);
  if (!from || !to) return null;
  const a = toMonths(from);
  const now = new Date();
  const b = /present|now/i.test(to) ? now.getFullYear() * 12 + now.getMonth() : toMonths(to);
  if (a === null || b === null || b < a) return null;
  const total = b - a + 1;
  const y = Math.floor(total / 12);
  const mo = total % 12;
  const yLabel = y ? `${y} yr${y > 1 ? "s" : ""}` : "";
  const mLabel = mo ? `${mo} mo${mo > 1 ? "s" : ""}` : "";
  return [yLabel, mLabel].filter(Boolean).join(" ");
}

function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="16.5" rx="3" />
      <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
    </svg>
  );
}

/** White pill: calendar icon · date range · optional duration. */
export default function DateBadge({
  dates,
  showDuration = true,
  className = "",
}: {
  dates: string;
  showDuration?: boolean;
  className?: string;
}) {
  const duration = showDuration ? durationLabel(dates) : null;
  return (
    <span
      className={`inline-flex h-8 items-center gap-2 whitespace-nowrap rounded-full border border-[rgba(30,41,59,0.1)] bg-white pl-2.5 pr-3 text-[13px] font-semibold text-ink shadow-[0_1px_2px_rgba(30,41,59,0.06)] ${className}`}
    >
      <span className="text-brand">
        <CalendarIcon />
      </span>
      {dates.replace(/\s*—\s*/, " – ")}
      {duration ? (
        <>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[rgba(30,41,59,0.25)]" />
          <span className="font-medium text-muted">{duration}</span>
        </>
      ) : null}
    </span>
  );
}
