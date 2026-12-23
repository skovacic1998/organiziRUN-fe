export type Participant = { id?: string; nickname: string; easyPaceSeconds: number };
export type Run = {
  token?: string;
  startsAt: string;
  timezone?: string;
  distanceKm: number;
  location: string;
  note?: string | null;
  paceOffsetSeconds?: number;
  participants: Participant[];
  recommendedPace?: { fromSecondsPerKm: number; toSecondsPerKm: number } | null;
  recommendedPaceRange?: { fromSecondsPerKm: number; toSecondsPerKm: number } | null;
};
export type PaceRange = { from: number; to: number };
export type PersonalDetails = {
  nickname: string;
  easyPaceSeconds: number;
  pb5kSeconds?: number;
  pb10kSeconds?: number;
  pbHalfMarathonSeconds?: number;
  pbMarathonSeconds?: number;
};
export type ApiError = Error & { status?: number; code?: string; field?: string };
async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
      signal: controller.signal,
      ...init,
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw Object.assign(new Error(body.message || body.error || "API error"), {
        status: res.status,
        code: body.code,
        field: body.field,
      });
    }
    return await res.json();
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw Object.assign(new Error("Zahtjev je predugo trajao. Pokušaj ponovno."), {
        code: "timeout",
      });
    }
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
}
export function createRun(body: Omit<Run, "participants"> & { organizer: PersonalDetails }) {
  return request<{ token: string; participantToken?: string }>("/api/runs", {
    method: "POST",
    body: JSON.stringify(body),
  });
}
export function getRun(token: string) {
  return request<Run>(`/api/runs/${encodeURIComponent(token)}`);
}
export function joinRun(token: string, body: PersonalDetails) {
  return request<{ participantToken?: string; run?: Run }>(
    `/api/runs/${encodeURIComponent(token)}/participants`,
    { method: "POST", body: JSON.stringify(body) },
  );
}

export function getRecommendedPaceRange(run: Run) {
  const apiRange = run.recommendedPace ?? run.recommendedPaceRange;
  if (
    apiRange &&
    Number.isFinite(apiRange.fromSecondsPerKm) &&
    Number.isFinite(apiRange.toSecondsPerKm)
  ) {
    return { from: apiRange.fromSecondsPerKm, to: apiRange.toSecondsPerKm };
  }
  if (run.participants.length < 2) return null;

  const slowestPace = Math.max(
    ...run.participants.map((participant) => participant.easyPaceSeconds),
  );
  const offset = run.paceOffsetSeconds ?? 0;
  return offset < 0
    ? { from: slowestPace + offset * 2, to: slowestPace + offset }
    : { from: slowestPace, to: slowestPace + offset };
}
