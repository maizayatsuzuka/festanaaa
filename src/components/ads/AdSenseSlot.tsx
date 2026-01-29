"use client";
import * as React from "react";

export default function AdSenseSlot({ height = 600 }: { height?: number }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.45)] overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
        <div className="text-sm font-semibold text-white/80">Publicidade</div>
        <div className="text-[11px] text-white/40">AdSense</div>
      </div>

      <div className="p-5">
        <div
          className="grid place-items-center rounded-2xl border border-dashed border-white/15 bg-black/20 text-center text-white/70"
          style={{ height }}
        >
          <div>
            <div className="text-xs text-white/60">Espaço para AdSense</div>
            <div className="mt-1 text-sm font-extrabold text-white/80">
              300x{height}
            </div>
            <div className="mt-2 text-[11px] text-white/45">
              mock / fictício
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
