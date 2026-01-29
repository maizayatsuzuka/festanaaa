"use client";

import { useLang } from "@/components/LanguageProvider";

type Props = { variant?: "banner" | "card" };

export function AdSlot({ variant = "banner" }: Props) {
  const { t } = useLang();

  if (variant === "card") {
    return (
      <div className="rounded-3xl bg-white text-neutral-900 border border-black/10 shadow-[0_18px_50px_rgba(0,0,0,0.35)] overflow-hidden">
        <div className="p-6">
          <div className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
            {t.ads.sponsored}
          </div>
          <div className="mt-2 text-xl font-semibold">{t.ads.headline}</div>
          <p className="mt-2 text-neutral-700">{t.ads.text}</p>

          <button className="mt-5 rounded-2xl bg-neutral-900 text-white px-5 py-3 font-semibold hover:opacity-90">
            {t.ads.cta}
          </button>

          <div className="mt-3 text-xs text-neutral-500">
            (Simulação) Patrocinado.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="text-xs text-white/60">{t.ads.sponsored}</div>
      <div className="mt-2 text-2xl font-semibold">{t.ads.headline}</div>
      <p className="mt-2 text-white/70">{t.ads.text}</p>

      <button className="mt-4 rounded-2xl bg-white text-black font-semibold px-5 py-3 hover:opacity-90">
        {t.ads.cta}
      </button>

      <div className="mt-2 text-xs text-white/40">(Simulação)</div>
    </div>
  );
}
