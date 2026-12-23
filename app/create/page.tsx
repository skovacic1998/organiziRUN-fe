"use client";
import { type SyntheticEvent, useState } from "react";
import { createRun } from "../../lib/api";
import { parseDistance, parseDuration, parsePace } from "../../lib/format";
import { text } from "../../lib/messages";
import { track } from "../../lib/analytics";
import { useRouter } from "next/navigation";
import { DatePicker } from "../../components/DatePicker";
import { PaceOffsetPicker } from "../../components/PaceOffsetPicker";
import { writeLocal } from "../../lib/storage";
type Errors = Record<string, string>;
const emptyPbs = { pb5k: "", pb10k: "", pbHalf: "", pbMarathon: "" };
export default function CreatePage() {
  const router = useRouter();
  const [note, setNote] = useState(false),
    [pbs, setPbs] = useState(false),
    [loading, setLoading] = useState(false),
    [errors, setErrors] = useState<Errors>({});
  const [form, setForm] = useState({
    date: "",
    time: "",
    distance: "",
    location: "",
    note: "",
    nickname: "",
    pace: "",
    offset: "0",
    ...emptyPbs,
  });
  const field = (key: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <>
      <input
        className={`sentence-input ${errors[key] ? "invalid" : ""}`}
        value={form[key as keyof typeof form]}
        onChange={(e) => setForm((current) => ({ ...current, [key]: e.target.value }))}
        aria-label={props.placeholder || key}
        {...props}
      />
      {errors[key] && <span className="field-error">{errors[key]}</span>}
    </>
  );
  function validate() {
    const e: Errors = {};
    const hasValidTime = /^([01]\d|2[0-3]):[0-5]\d$/.test(form.time);
    const start = form.date && hasValidTime ? new Date(`${form.date}T${form.time}`) : null;
    if (!form.date) e.date = text.required;
    else if (start && start.getTime() < Date.now()) e.date = text.pastDate;
    if (!form.time) e.time = text.required;
    else if (!hasValidTime) e.time = text.invalidTime;
    if (!parseDistance(form.distance)) e.distance = text.invalidDistance;
    if (!form.location.trim()) e.location = text.required;
    else if (form.location.trim().length > 500)
      e.location = "Mjesto može imati najviše 500 znakova.";
    if (!form.nickname.trim()) e.nickname = text.required;
    else if (form.nickname.trim().length > 100)
      e.nickname = "Nadimak može imati najviše 100 znakova.";
    if (note && form.note.trim().length > 2000)
      e.note = "Napomena može imati najviše 2000 znakova.";
    if (!parsePace(form.pace)) e.pace = text.invalidPace;
    if (pbs)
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
    if (!validate()) return;
    setLoading(true);
    let created = false;
    try {
      const result = await createRun({
        startsAt: new Date(`${form.date}T${form.time}`).toISOString(),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        distanceKm: parseDistance(form.distance)!,
        location: form.location.trim(),
        note: note && form.note.trim() ? form.note.trim() : null,
        paceOffsetSeconds: Number(form.offset),
        organizer: {
          nickname: form.nickname.trim(),
          easyPaceSeconds: parsePace(form.pace)!,
          ...(pbs && form.pb5k ? { pb5kSeconds: parseDuration(form.pb5k)! } : {}),
          ...(pbs && form.pb10k ? { pb10kSeconds: parseDuration(form.pb10k)! } : {}),
          ...(pbs && form.pbHalf ? { pbHalfMarathonSeconds: parseDuration(form.pbHalf)! } : {}),
          ...(pbs && form.pbMarathon ? { pbMarathonSeconds: parseDuration(form.pbMarathon)! } : {}),
        },
      });
      writeLocal(
        `organizirun-participant-${result.token}`,
        JSON.stringify({ nickname: form.nickname.trim(), token: result.participantToken || null }),
      );
      track("run_created");
      created = true;
      router.push(`/r/${result.token}`);
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : text.genericError });
    } finally {
      if (!created) setLoading(false);
    }
  }
  return (
    <section className="form-page">
      <p className="eyebrow">Nova pozivnica</p>
      <h1>Dogovorimo run.</h1>
      <form onSubmit={submit} noValidate>
        <div className="sentences">
          <p>
            Trčimo{" "}
            <DatePicker
              value={form.date}
              onChange={(date) => setForm((current) => ({ ...current, date }))}
              invalid={Boolean(errors.date)}
            />{" "}
            {errors.date && <span className="field-error">{errors.date}</span>} u{" "}
            {field("time", {
              placeholder: "08:00",
              inputMode: "numeric",
              pattern: "[0-2][0-9]:[0-5][0-9]",
              maxLength: 5,
              onBlur: (e) => {
                const value = e.currentTarget.value;
                if (/^\d{3,4}$/.test(value)) {
                  const normalized = value.padStart(4, "0");
                  setForm((current) => ({
                    ...current,
                    time: `${normalized.slice(0, 2)}:${normalized.slice(2)}`,
                  }));
                }
              },
            })}
            .
          </p>
          <p>
            Plan je prijeći {field("distance", { inputMode: "decimal", placeholder: "5,5" })} km.
          </p>
          <p>Nalazimo se {field("location", { placeholder: "kod Jaruna", maxLength: 500 })}.</p>
          {note ? (
            <p>
              Napomena:{" "}
              {field("note", { placeholder: "što bi ekipa trebala znati", maxLength: 2000 })}.
            </p>
          ) : (
            <button type="button" className="add-link" onClick={() => setNote(true)}>
              + Dodaj napomenu
            </button>
          )}
          <p>
            Moj nadimak je {field("nickname", { placeholder: "Ana", maxLength: 100 })}, a moj easy
            pace je{" "}
            {field("pace", {
              placeholder: "5:45",
              inputMode: "numeric",
              "aria-label": "Tempo laganog trčanja",
              "aria-describedby": "pace-hint",
            })}{" "}
            /km.
            <small id="pace-hint" className="pace-hint">
              Easy pace je tempo laganog trčanja. Primjerice, 5:45 znači 5 minuta i 45 sekundi po
              kilometru.
            </small>
          </p>
          {pbs ? (
            <p className="pb-sentence">
              Moji PB-jevi su: 5K {field("pb5k", { placeholder: "22:10", inputMode: "numeric" })},
              10K {field("pb10k", { placeholder: "46:00", inputMode: "numeric" })}, polumaraton{" "}
              {field("pbHalf", { placeholder: "1:45:00", inputMode: "numeric" })} i maraton{" "}
              {field("pbMarathon", { placeholder: "3:45:00", inputMode: "numeric" })}.
            </p>
          ) : (
            <button type="button" className="add-link" onClick={() => setPbs(true)}>
              Dodaj PB-jeve (opcionalno)
            </button>
          )}
          <p className="offset">
            Ciljani tempo pomakni za{" "}
            <PaceOffsetPicker
              value={Number(form.offset)}
              onChange={(offset) => setForm((current) => ({ ...current, offset: String(offset) }))}
            />
            .
          </p>
          {Number(form.offset) < 0 && (
            <p className="warning">Ovaj izbor pomiče cijeli ciljani raspon brže.</p>
          )}
        </div>
        {errors.form && (
          <p className="form-error" role="alert">
            {errors.form}
          </p>
        )}
        <button className="button" disabled={loading}>
          {loading ? "Stvaram…" : "Stvori pozivnicu"}
        </button>
      </form>
    </section>
  );
}
