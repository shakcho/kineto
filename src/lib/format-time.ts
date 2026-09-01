/* -------------------------------------------------------------------------------------------------
 * kineto — the one time-formatting system
 *
 * `RelativeTime` renders through these helpers so "2h ago" reads identically everywhere and the
 * absolute tooltip uses one locale format. Keeping the rules here (not inline in a component) is the
 * point: relative strings stay consistent across the whole app, and you tune the scale in one place.
 *
 * Runtime-only `Date.now()` is fine here (this is browser/render code, not a workflow script).
 * ----------------------------------------------------------------------------------------------- */

export type TimeInput = Date | number | string;

function toMs(input: TimeInput): number {
  if (input instanceof Date) return input.getTime();
  if (typeof input === "number") return input;
  return new Date(input).getTime();
}

const SEC = 1000;
const MIN = 60 * SEC;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;

/**
 * Compact relative string: "just now", "5m ago", "2h ago", "3d ago", "2w ago", then an absolute
 * short date for anything older. Future times read "in 5m". `now` is injectable for testing/SSR.
 */
export function formatRelativeTime(input: TimeInput, now: TimeInput = Date.now()): string {
  const then = toMs(input);
  const nowMs = toMs(now);
  const diff = nowMs - then; // > 0 ⇒ in the past
  const past = diff >= 0;
  const abs = Math.abs(diff);

  if (abs < 45 * SEC) return "just now";

  const unit = (n: number, u: string) => (past ? `${n}${u} ago` : `in ${n}${u}`);

  if (abs < HOUR) return unit(Math.max(1, Math.round(abs / MIN)), "m");
  if (abs < DAY) return unit(Math.round(abs / HOUR), "h");
  if (abs < WEEK) return unit(Math.round(abs / DAY), "d");
  if (abs < 4 * WEEK) return unit(Math.round(abs / WEEK), "w");
  return formatAbsoluteDate(then, nowMs);
}

/** Short calendar date — "Jan 5", or "Jan 5, 2023" when the year differs from `now`. */
export function formatAbsoluteDate(input: TimeInput, now: TimeInput = Date.now()): string {
  const date = new Date(toMs(input));
  const sameYear = new Date(toMs(now)).getFullYear() === date.getFullYear();
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
  }).format(date);
}

/** Full, unambiguous timestamp for the hover tooltip — e.g. "Jan 5, 2024, 3:42 PM". */
export function formatAbsoluteTime(input: TimeInput): string {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(toMs(input)));
}

/**
 * How long (ms) until the relative string could meaningfully change — used by `RelativeTime` to
 * schedule the next tick. Tighter near "now", lazier for older timestamps so we don't re-render
 * a year-old date every few seconds.
 */
export function relativeUpdateInterval(input: TimeInput, now: TimeInput = Date.now()): number {
  const abs = Math.abs(toMs(now) - toMs(input));
  if (abs < 45 * SEC) return 10 * SEC;
  if (abs < HOUR) return 30 * SEC;
  if (abs < DAY) return 5 * MIN;
  return HOUR;
}
