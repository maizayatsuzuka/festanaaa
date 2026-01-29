"use client";

import { useLang } from "@/components/LanguageProvider";

export function AdSenseBox() {
  const { t } = useLang();

  return (
    <div className="rounded-3xl border border-white/10 bg-black/20 p-6">
      <div className="text-xs text-white/50">{t.ads.adsense}</div>
      <div className="mt-3 h-24 rounded-2xl border border-dashed border-white/20 flex items-center justify-center text-white/40">
        {t.ads.placeholder}
      </div>
      <div className="mt-2 text-xs text-white/40">
        (Simulação) Em produção vira AdSense real.
      </div>
    </div>
  );
}
