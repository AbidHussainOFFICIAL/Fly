import type { Flight } from "@/data/flights";

/** Sample flights leave at least this many days from today. */
const MIN_NOTICE_DAYS = 3;
const DAY_MS = 86_400_000;

/** Today's date in Pakistan as YYYY-MM-DD, whatever time zone the server runs in. */
function todayInPakistan(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Karachi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const part = (type: string) => parts.find((p) => p.type === type)?.value;

  return `${part("year")}-${part("month")}-${part("day")}`;
}

/**
 * The upcoming date for a sample flight: its weekday, at least three days from
 * today, plus `weeksAhead` weeks. Returns YYYY-MM-DD, so cards never show a
 * date that has passed.
 */
export function getFlightDate(flight: Flight, now = new Date()): string {
  const earliest =
    new Date(`${todayInPakistan(now)}T00:00:00Z`).getTime() +
    MIN_NOTICE_DAYS * DAY_MS;
  const daysToWeekday =
    (flight.weekday - new Date(earliest).getUTCDay() + 7) % 7;
  const departure = earliest + (daysToWeekday + flight.weeksAhead * 7) * DAY_MS;

  return new Date(departure).toISOString().slice(0, 10);
}
