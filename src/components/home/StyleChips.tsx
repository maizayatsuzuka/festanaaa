"use client";

import * as React from "react";

export default function StyleChips({
  styles,
  value,
  onChange,
}: {
  styles: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="mt-4">
      <div className="flex gap-3 overflow-x-auto pb-2 [-webkit-overflow-scrolling:touch]">
        {styles.map((s) => {
          const active = s === value;
          return (
            <button
              key={s}
              onClick={() => onChange(s)}
              className={[
                "shrink-0 rounded-2xl px-4 py-3 text-base font-semibold",
                "border border-white/10 backdrop-blur-xl",
                active
                  ? "bg-white/15 text-white"
                  : "bg-white/5 text-white/80 hover:bg-white/10",
              ].join(" ")}
            >
              {s}
            </button>
          );
        })}
      </div>
    </div>
  );
}
