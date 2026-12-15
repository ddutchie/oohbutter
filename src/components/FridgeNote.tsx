"use client";

import { useState } from "react";

// Draft staples list — Imke to edit. Kept in one place so the note is easy to update.
const staples = [
  "Good butter",
  "Olive oil",
  "Lemons",
  "Flaky salt",
  "Garlic",
  "Eggs",
  "Parmesan",
  "Rotisserie chicken",
  "Tinned tomatoes",
  "Chickpeas",
  "Tahini",
  "Honey",
  "Chilli flakes",
  "Cinnamon",
  "Frozen peas",
];

export default function FridgeNote() {
  const [missing, setMissing] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const toggle = (item: string) =>
    setMissing((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );

  const copyList = async () => {
    const text = `Ooh Butter fridge note — to buy:\n${missing
      .map((i) => `• ${i}`)
      .join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Fridge door */}
      <div className="relative rounded-[2.5rem] bg-gradient-to-br from-sky/70 via-sky/45 to-sky/25 px-6 pt-14 pb-16 shadow-inner ring-1 ring-sky/60 sm:px-10">
        {/* Freezer line + handle */}
        <div className="absolute inset-x-8 top-9 h-px bg-deep-olive/15" />
        <div className="absolute right-4 top-16 h-40 w-2 rounded-full bg-deep-olive/25 shadow-sm" />

        {/* The note */}
        <div className="relative -rotate-1 rounded-md bg-[#fffdf4] px-6 py-7 shadow-[0_18px_35px_rgba(52,67,33,0.28)] sm:px-8">
          {/* Tape */}
          <div className="absolute -top-3 left-8 h-6 w-24 -rotate-6 rounded-sm bg-lemon/70 shadow-sm" />
          <div className="absolute -top-3 right-8 h-6 w-24 rotate-3 rounded-sm bg-lemon/70 shadow-sm" />
          {/* Magnets */}
          <div className="absolute -left-3 top-16 h-7 w-7 rounded-full bg-tomato shadow-md ring-2 ring-white/50" />
          <div className="absolute -right-3 top-40 h-7 w-7 rounded-full bg-lemon shadow-md ring-2 ring-white/50" />
          <div className="absolute -left-3 bottom-24 h-7 w-7 rounded-full bg-olive shadow-md ring-2 ring-white/50" />

          <h3 className="font-display text-4xl leading-none text-deep-olive">
            The fridge note
          </h3>
          <p className="mt-2 text-sm text-deep-olive/75">
            Pantry staples I always keep in the house. Tick what you&apos;re
            missing and take the list shopping.
          </p>

          <ul className="mt-5 grid grid-cols-2 gap-x-5 gap-y-2.5">
            {staples.map((item) => {
              const ticked = missing.includes(item);
              return (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => toggle(item)}
                    aria-pressed={ticked}
                    className="group flex w-full items-center gap-2.5 border-b border-dashed border-deep-olive/20 pb-1.5 text-left"
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border-2 text-sm font-bold transition-colors ${
                        ticked
                          ? "border-tomato bg-tomato text-cream"
                          : "border-deep-olive/40 bg-transparent text-transparent group-hover:border-tomato"
                      }`}
                    >
                      ✓
                    </span>
                    <span
                      className={`font-display text-2xl leading-none ${
                        ticked
                          ? "text-deep-olive/45 line-through decoration-tomato decoration-2"
                          : "text-deep-olive"
                      }`}
                    >
                      {item}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={copyList}
              disabled={missing.length === 0}
              className="rounded-full bg-lemon px-5 py-2.5 text-sm font-semibold text-deep-olive transition-colors enabled:hover:bg-olive enabled:hover:text-cream disabled:cursor-not-allowed disabled:opacity-45"
            >
              {copied
                ? "Copied ✓"
                : missing.length === 0
                  ? "Tick what you're missing"
                  : `Copy my list (${missing.length})`}
            </button>
            <span className="font-display text-2xl leading-none text-tomato">
              — Imke
            </span>
          </div>
        </div>

        {/* Sticky notes */}
        <div className="absolute -bottom-8 left-5 w-32 -rotate-6 rounded-sm bg-lemon px-3 py-3 shadow-md sm:left-8">
          <p className="font-display text-2xl leading-tight text-deep-olive">
            butter!! (obviously)
          </p>
        </div>
        <div className="absolute -bottom-7 right-3 w-32 rotate-3 rounded-sm bg-petal px-3 py-3 shadow-md sm:right-10">
          <p className="font-display text-2xl leading-tight text-deep-olive">
            lemons for everything
          </p>
        </div>
      </div>
    </div>
  );
}
