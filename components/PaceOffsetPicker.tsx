"use client";

import { useEffect, useRef, useState } from "react";

const options = [
  { value: -30, label: "−30 s/km" },
  { value: -15, label: "−15 s/km" },
  { value: 0, label: "0 s/km" },
  { value: 15, label: "+15 s/km" },
  { value: 30, label: "+30 s/km" },
];

type Props = { value: number; onChange: (value: number) => void };

export function PaceOffsetPicker({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [displayValue, setDisplayValue] = useState(value);
  const [isRolling, setIsRolling] = useState(false);
  const [previousValue, setPreviousValue] = useState(value);
  const [rollDirection, setRollDirection] = useState(1);
  const pickerRef = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<number | null>(null);
  const formatOffset = (offset: number) =>
    `${offset > 0 ? "+" : offset < 0 ? "−" : ""}${Math.abs(offset)}`;
  const displayLabel = `${formatOffset(isRolling ? displayValue : value)} s/km`;

  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [open]);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  function rollTo(nextValue: number) {
    const from = isRolling ? displayValue : value;
    const to = nextValue;
    setOpen(false);
    if (from === to) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    onChange(nextValue);
    setPreviousValue(from);
    setDisplayValue(to);
    setIsRolling(true);
    const direction = Math.sign(to - from);
    setRollDirection(direction);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setIsRolling(false);
    }, 330);
  }

  const digits = (number: number) => String(Math.abs(number)).padStart(2, "0").split("");
  const visibleValue = isRolling ? displayValue : value;
  const oldDigits = digits(previousValue);
  const newDigits = digits(visibleValue);

  return (
    <span className="offset-picker" ref={pickerRef}>
      <button
        type="button"
        className="picker-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {isRolling ? (
          <span className="offset-readout" aria-label={displayLabel}>
            <span className="offset-number">
              {visibleValue > 0 && "+"}
              {visibleValue < 0 && "−"}
              <span className="digit-counter">
                {newDigits.map((digit, index) => (
                  <span className="digit-window" key={index}>
                    <span
                      key={`${previousValue}-${displayValue}-${index}`}
                      className={`digit-strip ${rollDirection > 0 ? "roll-up" : "roll-down"}`}
                    >
                      {rollDirection > 0 ? (
                        <>
                          <span>{oldDigits[index]}</span>
                          <span>{digit}</span>
                        </>
                      ) : (
                        <>
                          <span>{digit}</span>
                          <span>{oldDigits[index]}</span>
                        </>
                      )}
                    </span>
                  </span>
                ))}
              </span>
            </span>
            <span className="offset-unit">s/km</span>
          </span>
        ) : (
          <span className="offset-readout">
            <span className="offset-number">{formatOffset(visibleValue)}</span>
            <span className="offset-unit">s/km</span>
          </span>
        )}
      </button>
      {open && (
        <span className="offset-popover" role="listbox" aria-label="Tempo pomak">
          {options.map((option) => (
            <button
              type="button"
              role="option"
              aria-selected={option.value === value}
              className={option.value === value ? "selected" : ""}
              key={option.value}
              onClick={() => rollTo(option.value)}
            >
              {option.value === value && <span aria-hidden="true">✓</span>}
              {option.label}
            </button>
          ))}
        </span>
      )}
    </span>
  );
}
