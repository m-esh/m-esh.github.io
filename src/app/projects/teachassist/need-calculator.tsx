"use client";

import * as React from "react";

function Slider({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  const id = React.useId();
  return (
    <div className="flex flex-col">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id}>{label}</label>
        <span className="text-lg font-semibold tabular-nums">{value}%</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        aria-valuetext={`${value}%`}
        onChange={(e) => onChange(Number(e.target.value))}
        className="focus-ring h-11 w-full cursor-pointer rounded-lg accent-primary"
      />
    </div>
  );
}

export function NeedCalculator() {
  const [current, setCurrent] = React.useState(84);
  const [left, setLeft] = React.useState(30);
  const [goal, setGoal] = React.useState(86);

  // Hundredths of a percent, so the comparisons below stay in whole numbers.
  const banked = current * (100 - left);
  const missing = goal * 100 - banked;
  const best = (banked + left * 100) / 100;
  // Rounded up: a rounded-down answer would fall just short of the goal.
  const need = Math.ceil((missing * 10) / left) / 10;

  let headline = `${need.toFixed(1)}%`;
  let detail = `is what you'd need on what's left to finish at ${goal}%.`;
  if (missing <= 0) {
    headline = "Already there";
    detail = `A zero on everything left would still finish at ${goal}% or higher.`;
  } else if (missing > left * 100) {
    headline = "Out of reach";
    detail = `100% on everything left would finish at ${best.toFixed(1)}%.`;
  }

  return (
    <div className="grid gap-8 rounded-xl bg-card/70 p-6 sm:p-8 md:grid-cols-2 md:items-center md:gap-12">
      <div className="flex flex-col gap-3">
        <Slider label="Mark so far" value={current} min={40} max={100} onChange={setCurrent} />
        <Slider label="Still to come, out of the whole course" value={left} min={5} max={95} onChange={setLeft} />
        <Slider label="Goal" value={goal} min={50} max={100} onChange={setGoal} />
      </div>
      <p aria-live="polite" className="flex min-h-32 flex-col justify-center gap-2">
        <span className="font-display text-4xl font-semibold tracking-tight tabular-nums text-primary sm:text-5xl">
          {headline}
        </span>
        <span className="max-w-xs leading-relaxed text-muted-foreground">{detail}</span>
      </p>
    </div>
  );
}
