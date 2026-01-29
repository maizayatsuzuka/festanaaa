"use client";

import * as React from "react";

type CitySelectorProps = {
  city: string;
  setCity: (city: string) => void;
  cities: string[];
};

const SELECT_CLASS =
  "w-full h-8 rounded-2xl border border-white/10 bg-white/5 bg-none " +
  "px-4 pr-10 text-white/90 outline-none " +
  "focus:border-white/20 focus:ring-2 focus:ring-white/10 " +
  "appearance-none lg:w-[320px] xl:w-[360px]";

const WRAP_CLASS = "flex items-center gap-3 mt-3";
const LABEL_CLASS = "min-w-[72px] text-sm text-white/60 shrink-0";

export default function CitySelector({
  city,
  setCity,
  cities,
}: CitySelectorProps) {
  return (
    <div className={WRAP_CLASS}>
      <span className={LABEL_CLASS}>Cidade</span>

      {/* 🔑 mobile ocupa tudo | desktop não estica */}
      <div className="relative w-full flex-1 lg:w-auto lg:flex-none">
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className={SELECT_CLASS}
        >
          {cities.map((c) => (
            <option key={c} value={c} className="bg-[#050b1a]">
              {c}
            </option>
          ))}
        </select>

        {/* seta consistente */}
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/50">
          ▾
        </span>
      </div>
    </div>
  );
}
