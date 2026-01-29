"use client";

import Link from "next/link";

type Ad = {
  id: string;
  title: string;
  subtitle?: string;
  city?: string;
  badge?: string; // "Patrocinado"
  cta: string;
  href: string;   // link interno ou externo
};

const ADS: Ad[] = [
  {
    id: "ad-1",
    title: "Salão Sakura Beauty",
    subtitle: "Corte + hidratação com desconto",
    city: "Toyota",
    badge: "Patrocinado",
    cta: "Ver oferta",
    href: "/anuncios/sakura-beauty",
  },
  {
    id: "ad-2",
    title: "Restaurante Brazil House",
    subtitle: "Feijoada no sábado",
    city: "Nagoya",
    badge: "Patrocinado",
    cta: "Abrir",
    href: "/anuncios/brazil-house",
  },
  {
    id: "ad-3",
    title: "Loja de Roupas Trend JP",
    subtitle: "Cupom: FESTANA10",
    city: "Hamamatsu",
    badge: "Patrocinado",
    cta: "Usar cupom",
    href: "/anuncios/trend-jp",
  },
];

export default function SponsoredAds() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-white/90">Anúncios</h3>
        <span className="text-xs text-white/50">Conteúdo pago</span>
      </div>

      <div className="mt-4 space-y-3">
        {ADS.map((ad) => (
          <div
            key={ad.id}
            className="rounded-2xl border border-white/10 bg-black/20 p-4 hover:bg-white/5 transition"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-semibold text-white/90">
                    {ad.title}
                  </p>
                  <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/60">
                    {ad.badge ?? "Patrocinado"}
                  </span>
                </div>

                {ad.subtitle ? (
                  <p className="mt-1 text-xs text-white/60 line-clamp-2">
                    {ad.subtitle}
                  </p>
                ) : null}

                {ad.city ? (
                  <p className="mt-2 text-[11px] text-white/45">{ad.city}</p>
                ) : null}
              </div>

              <Link
                href={ad.href}
                className="shrink-0 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/85 hover:bg-white/10"
              >
                {ad.cta}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <Link
          href="/anunciar"
          className="inline-flex w-full justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/90 hover:bg-white/10"
        >
          Anunciar no Radar →
        </Link>
      </div>
    </div>
  );
}
