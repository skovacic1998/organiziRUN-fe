"use client";
import { type SyntheticEvent, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ApiError, getRecommendedPaceRange, getRun, joinRun, Run } from "../../../lib/api";
import {
  formatDistance,
  formatPace,
  formatRunDateTime,
  formatRunName,
  parseDuration,
  parsePace,
} from "../../../lib/format";
import { text } from "../../../lib/messages";
import { track } from "../../../lib/analytics";
import { readLocal, removeLocal, writeLocal } from "../../../lib/storage";
type Props = { params: Promise<{ token: string }> };
type Errors = Record<string, string>;
export default function InvitePage({ params }: Props) {
  const [token, setToken] = useState("");
  const [run, setRun] = useState<Run | null>(null),
    [status, setStatus] = useState<"loading" | "ready" | "missing" | "error">("loading"),
    [identity, setIdentity] = useState<{
      nickname: string;
      id?: string;
      expiresAt?: number;
    } | null>(null),
    [showPbs, setShowPbs] = useState(false),
    [copied, setCopied] = useState(false),
    [copyError, setCopyError] = useState(false);
  const [form, setForm] = useState({
      nickname: "",
      pace: "",
      pb5k: "",
      pb10k: "",
      pbHalf: "",
      pbMarathon: "",
    }),
    [errors, setErrors] = useState<Errors>({}),
    [joining, setJoining] = useState(false);
  const requestId = useRef(0);
  const openedToken = useRef<string | null>(null);
  const hasRun = useRef(false);
  useEffect(() => {
    params.then(({ token }) => {
      setToken(token);
      const saved = readLocal(`organizirun-participant-${token}`);
      if (saved)
        try {
          const parsed = JSON.parse(saved) as { nickname: string; id?: string; expiresAt?: number };
          if (!parsed.expiresAt || parsed.expiresAt > Date.now()) setIdentity(parsed);
          else removeLocal(`organizirun-participant-${token}`);
        } catch {
          setIdentity({ nickname: saved });
        }
    });
  }, [params]);
  const load = useCallback(async () => {
    if (!token) return;
    const activeRequest = ++requestId.current;
    try {
      const data = await getRun(token);
      if (activeRequest !== requestId.current) return;
      setRun(data);
      hasRun.current = true;
      setStatus("ready");
    } catch (error) {
      if (activeRequest !== requestId.current) return;
      const status = (error as ApiError).status;
      if (status === 404 || status === 410) {
        removeLocal(`organizirun-participant-${token}`);
        setStatus("missing");
      } else if (!hasRun.current) setStatus("error");
    }
  }, [token]);
  useEffect(() => {
    const timeout = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timeout);
  }, [load]);
  useEffect(() => {
    if (!token || status !== "ready") return;
    if (openedToken.current !== token) {
      track("invite_opened");
      openedToken.current = token;
    }
    const refresh = () => document.visibilityState === "visible" && load();
    const id = window.setInterval(refresh, 12000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [token, status, load]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(`${location.origin}/r/${encodeURIComponent(token)}`);
      setCopied(true);
      setCopyError(false);
      track("invite_copied");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyError(true);
    }
  }
  function validate() {
    const e: Errors = {};
    if (!form.nickname.trim()) e.nickname = text.required;
    else if (form.nickname.trim().length > 100)
      e.nickname = "Nadimak može imati najviše 100 znakova.";
    if (!parsePace(form.pace)) e.pace = text.invalidPace;
    if (showPbs)
      Object.entries({
        pb5k: form.pb5k,
        pb10k: form.pb10k,
        pbHalf: form.pbHalf,
        pbMarathon: form.pbMarathon,
      }).forEach(([k, v]) => {
        if (v && !parseDuration(v)) e[k] = text.invalidDuration;
      });
    setErrors(e);
    return !Object.keys(e).length;
  }
  async function submit(e: SyntheticEvent<HTMLFormElement, SubmitEvent>) {
    e.preventDefault();
    if (!validate() || !token) return;
    setJoining(true);
    try {
      const result = await joinRun(token, {
        nickname: form.nickname.trim(),
        easyPaceSeconds: parsePace(form.pace)!,
        ...(form.pb5k ? { pb5kSeconds: parseDuration(form.pb5k)! } : {}),
        ...(form.pb10k ? { pb10kSeconds: parseDuration(form.pb10k)! } : {}),
        ...(form.pbHalf ? { pbHalfMarathonSeconds: parseDuration(form.pbHalf)! } : {}),
        ...(form.pbMarathon ? { pbMarathonSeconds: parseDuration(form.pbMarathon)! } : {}),
      });
      const joinedRun = result.run;
      const participant = joinedRun?.participants.find(
        (item) => item.nickname === form.nickname.trim(),
      );
      const saved = {
        nickname: form.nickname.trim(),
        id: participant?.id,
        expiresAt: joinedRun
          ? new Date(joinedRun.startsAt).getTime() + 24 * 60 * 60 * 1000
          : undefined,
      };
      writeLocal(`organizirun-participant-${token}`, JSON.stringify(saved));
      setIdentity(saved);
      track("participant_joined");
      requestId.current += 1;
      if (joinedRun) {
        setRun(joinedRun);
        hasRun.current = true;
      } else await load();
    } catch (error) {
      const e = error as ApiError;
      if (e.status === 409 && /nickname|duplicate/i.test(`${e.code} ${e.message}`))
        setErrors({
          nickname: `${form.nickname.trim()} je već prijavljen na ovaj run — odaberi drugi nadimak.`,
        });
      else if (e.status === 409) setErrors({ form: "Ekipa je puna — prijavljeno je 50 ljudi." });
      else setErrors({ form: e.message || text.genericError });
    } finally {
      setJoining(false);
    }
  }
  if (status === "loading")
    return (
      <section className="form-page">
        <p className="loading">Učitavam pozivnicu…</p>
      </section>
    );
  if (status === "error")
    return (
      <section className="form-page">
        <h1>Pozivnica se trenutačno ne može učitati.</h1>
        <p>Provjeri vezu i pokušaj ponovno.</p>
        <button className="button" onClick={() => void load()}>
          Pokušaj ponovno
        </button>
      </section>
    );
  if (status === "missing")
    return (
      <section className="form-page">
        <h1>Ova pozivnica više nije dostupna.</h1>
        <p>Run je istekao ili ne postoji.</p>
        <Link className="button" href="/create">
          Stvori novi run
        </Link>
      </section>
    );
  if (!run) return null;
  const range = getRecommendedPaceRange(run);
  const own =
    identity &&
    run.participants.find((p) =>
      identity.id ? p.id === identity.id : p.nickname === identity.nickname,
    );
  const isFull = run.participants.length >= 50;
  const names = run.participants.map((p) => p.nickname);
  const field = (key: string, placeholder: string) => (
    <>
      <input
        className={`sentence-input ${errors[key] ? "invalid" : ""}`}
        value={form[key as keyof typeof form]}
        onChange={(e) => setForm((current) => ({ ...current, [key]: e.target.value }))}
        placeholder={placeholder}
        aria-label={placeholder}
        maxLength={key === "nickname" ? 100 : undefined}
      />
      {errors[key] && <span className="field-error">{errors[key]}</span>}
    </>
  );
  return (
    <section className="invite-page">
      <div className="run-details">
        <p className="eyebrow">Pozivnica za run</p>
        <h1>{formatRunName(run.startsAt, run.timezone)}</h1>
        <p className="technical">{formatRunDateTime(run.startsAt, run.timezone)}</p>
        <p>
          {run.location} · {formatDistance(run.distanceKm)} km
        </p>
        {run.note && <p>Napomena: {run.note}</p>}
        <button className="button secondary" onClick={copy}>
          {copied ? "Kopirano ✓" : "Kopiraj link"}
        </button>
        {copyError && (
          <p className="copy-error" role="status">
            Link nije moguće kopirati automatski. Označi i kopiraj:{" "}
            {`${location.origin}/r/${token}`}
          </p>
        )}
      </div>
      {!own && !isFull && (
        <form className="join-form" onSubmit={submit} noValidate>
          <h2>Prijava</h2>
          <p>Prijavljujem se na ovaj run.</p>
          <p>
            Moj nadimak je {field("nickname", "Ana")}, a moj easy pace je {field("pace", "5:45")}{" "}
            /km.
          </p>
          {showPbs ? (
            <p className="pb-sentence">
              PB-jevi: 5K {field("pb5k", "22:10")}, 10K {field("pb10k", "46:00")}, polumaraton{" "}
              {field("pbHalf", "1:45:00")} i maraton {field("pbMarathon", "3:45:00")}.
            </p>
          ) : (
            <button type="button" className="add-link" onClick={() => setShowPbs(true)}>
              Dodaj PB-jeve (opcionalno)
            </button>
          )}
          {errors.form && <p className="form-error">{errors.form}</p>}
          <button className="button" disabled={joining}>
            {joining ? "Prijavljujem…" : "Trčim!"}
          </button>
        </form>
      )}
      {!own && isFull && (
        <section className="join-form">
          <p>Ekipa je puna — prijavljeno je 50 ljudi.</p>
        </section>
      )}
      <section className="team">
        <h2>Ekipa i tempo</h2>
        <p className="team-sentence">Trčiš s {names.join(", ")}.</p>
        <ul>
          {run.participants.map((p) => (
            <li key={p.id || p.nickname} className={p === own ? "me" : ""}>
              <span>{p.nickname}</span>
              <code>{formatPace(p.easyPaceSeconds)} /km</code>
            </li>
          ))}
        </ul>
        {run.participants.length < 2 ? (
          <p className="pace-message">Čekamo još jednog trkača za zajednički tempo.</p>
        ) : range ? (
          <p className="pace-message">
            <strong>
              {formatPace(range.from)}–{formatPace(range.to)} /km
            </strong>
          </p>
        ) : (
          <p className="pace-message">Preporučeni tempo trenutačno nije dostupan.</p>
        )}
      </section>
    </section>
  );
}
