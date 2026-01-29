"use client";

import * as React from "react";

type Props = {
  title?: string;
  size?: "300x250" | "300x600" | "728x90";
};

export default function FakeAdSense({ title = "Publicidade", size = "300x600" }: Props) {
  const [w, h] = size.split("x").map(Number);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.45)] overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
        <div className="text-sm font-semibold text-white/80">{title}</div>
        <div className="text-[11px] text-white/40">AdSense</div>
      </div>

      {/* Área do “anúncio” */}
      <div className="p-5">
        <div
          className="mx-auto grid place-items-center rounded-2xl border border-dashed border-white/15 bg-black/20 text-center"
          style={{ width: w, height: h }}
        >
          <div>
            <div className="text-xs text-white/60">Espaço publicitário</div>
            <div className="mt-1 text-sm font-bold text-white/85">
              {size}
            </div>
            <div className="mt-2 text-[11px] text-white/45">
              (fictício para layout)
            </div>

            <div className="mt-4 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold text-white/70">
              Google AdSense (mock)
            </div>
          </div>
        </div>

        <div className="mt-4 text-[11px] text-white/40">
          * Quando você for integrar de verdade, este bloco vira o script/slot do AdSense.
        </div>
      </div>
    </div>
  );
}
