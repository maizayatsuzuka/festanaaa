"use client";

import * as React from "react";

export default function CityChips({
  cities,
  value,
  onChange,
}: {
  cities: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 [-webkit-overflow-scrolling:touch]">
      {cities.map((c) => {
        const active = c === value;
        return (
          <button
            key={c}
            onClick={() => onChange(c)}
            className={[
              "shrink-0 rounded-2xl px-4 py-2.5 text-base font-semibold",
              "border border-white/10 backdrop-blur-xl",
              active
                ? "bg-white/15 text-white"
                : "bg-white/5 text-white/80 hover:bg-white/10",
            ].join(" ")}
          >
            {c}
          </button>
        );
      })}
    </div>
  );
}
