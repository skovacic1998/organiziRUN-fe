export function parsePace(value: string) {
  const compact = value.trim().replace(/^0+(?=\d)/, "");
  const normalized = /^\d{3,4}$/.test(compact)
    ? `${compact.slice(0, -2)}:${compact.slice(-2)}`
    : compact;
  const m = normalized.match(/^(\d{1,2}):([0-5]\d)$/);
  if (!m) return null;
  const seconds = Number(m[1]) * 60 + Number(m[2]);
  return seconds >= 60 && seconds <= 1800 ? seconds : null;
}
export function formatPace(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
export function parseDuration(value: string) {
  const compact = value.trim();
  const normalized = /^\d{3,4}$/.test(compact)
    ? `${compact.slice(0, -2)}:${compact.slice(-2)}`
    : /^\d{5,6}$/.test(compact)
      ? `${compact.slice(0, -4)}:${compact.slice(-4, -2)}:${compact.slice(-2)}`
      : compact;
  const p = normalized.split(":");
  if (!/^(\d{1,2}:)?[0-5]?\d:[0-5]\d$/.test(normalized)) return null;
  const n = p.map(Number);
  return n.length === 2 ? n[0] * 60 + n[1] : n[0] * 3600 + n[1] * 60 + n[2];
}
export function parseDistance(value: string) {
  const normalized = value.trim().replace(",", ".");
  if (!/^\d{1,6}(?:\.\d{1,2})?$/.test(normalized)) return null;
  const number = Number(normalized);
  return number > 0 && number <= 999999.99 ? number : null;
}
export function formatDistance(value: number) {
  return new Intl.NumberFormat("hr-HR", { maximumFractionDigits: 2 }).format(value);
}
export function formatDate(value: string) {
  return new Intl.DateTimeFormat("hr-HR", { dateStyle: "long" }).format(new Date(value));
}

export function formatRunDateTime(startsAt: string, timezone?: string) {
  return new Intl.DateTimeFormat("hr-HR", {
    dateStyle: "long",
    timeStyle: "short",
    ...(timezone ? { timeZone: timezone } : {}),
  }).format(new Date(startsAt));
}

export function formatRunName(startsAt: string, timezone?: string) {
  const date = new Date(startsAt);
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      hourCycle: "h23",
      ...(timezone ? { timeZone: timezone } : {}),
    }).format(date),
  );

  if (hour < 12) return "Morning Run";
  if (hour < 18) return "Afternoon Run";
  return "Night Run";
}
