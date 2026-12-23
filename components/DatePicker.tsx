"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Props = { value: string; onChange: (value: string) => void; invalid?: boolean };
const weekdays = ["Po", "Ut", "Sr", "Če", "Pe", "Su", "Ne"];

function isoDate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function readableDate(value: string) {
  if (!value) return "datum";
  return new Intl.DateTimeFormat("hr-HR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));
}

export function DatePicker({ value, onChange, invalid }: Props) {
  const selected = value ? new Date(`${value}T12:00:00`) : null;
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(() => selected || new Date());
  const pickerRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [open]);
  const days = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7;
    const start = new Date(month.getFullYear(), month.getMonth(), 1 - offset);
    return Array.from(
      { length: 42 },
      (_, index) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + index),
    );
  }, [month]);
  const today = isoDate(new Date());
  return (
    <span className="date-picker" ref={pickerRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`picker-trigger ${invalid ? "invalid" : ""}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {readableDate(value)}
      </button>
      {open && (
        <span
          className="calendar-popover"
          role="dialog"
          aria-label="Odaberi datum"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setOpen(false);
              triggerRef.current?.focus();
            }
          }}
        >
          <span className="calendar-head">
            <button
              type="button"
              aria-label="Prethodni mjesec"
              onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
            >
              ←
            </button>
            <strong>
              {new Intl.DateTimeFormat("hr-HR", { month: "long", year: "numeric" }).format(month)}
            </strong>
            <button
              type="button"
              aria-label="Sljedeći mjesec"
              onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
            >
              →
            </button>
          </span>
          <span className="calendar-grid calendar-weekdays">
            {weekdays.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </span>
          <span className="calendar-grid">
            {days.map((day) => {
              const date = isoDate(day);
              const inMonth = day.getMonth() === month.getMonth();
              return (
                <button
                  type="button"
                  key={date}
                  className={`${!inMonth ? "outside" : ""} ${date === value ? "selected" : ""} ${date === today ? "today" : ""}`}
                  aria-label={new Intl.DateTimeFormat("hr-HR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }).format(day)}
                  aria-pressed={date === value}
                  onClick={() => {
                    onChange(date);
                    setOpen(false);
                  }}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </span>
          <button
            type="button"
            className="calendar-today"
            onClick={() => {
              onChange(today);
              setMonth(new Date());
              setOpen(false);
            }}
          >
            Danas
          </button>
        </span>
      )}
    </span>
  );
}
