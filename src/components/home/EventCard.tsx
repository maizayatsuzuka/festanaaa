import * as React from "react";
import Link from "next/link";
import { GlassCard } from "@/components/home/GlassCard";
import ImageCarousel from "./ImageCarousel";

export function EventCard({ e }: { e: EventItem }) {
  const fallback =
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=70";

  const images = (e.imageUrls && e.imageUrls.length ? e.imageUrls : [(e as any).imageUrl || fallback]).slice(0, 5);

  // maps (melhor: usar cidade + venue, se tiver)
  const q = encodeURIComponent(`${e.venue ?? ""} ${e.city ?? ""} ${e.title ?? ""}`.trim());
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${q}`;

  // -------- SALVAR (favoritos) ----------
  const storageKey = "radar_favorites";
  const [saved, setSaved] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      const ids: string[] = raw ? JSON.parse(raw) : [];
      setSaved(ids.includes(e.id));
    } catch {
      setSaved(false);
    }
  }, [e.id]);

  function toggleSave() {
    try {
      const raw = localStorage.getItem(storageKey);
      const ids: string[] = raw ? JSON.parse(raw) : [];
      const next = ids.includes(e.id) ? ids.filter((x) => x !== e.id) : [...ids, e.id];
      localStorage.setItem(storageKey, JSON.stringify(next));
      setSaved(next.includes(e.id));
    } catch {
      // se der ruim, pelo menos não quebra a UI
    }
  }

  return (
    <GlassCard className="overflow-hidden">
      {/* FLYER GRANDE */}
      {/* wrapper da imagem precisa ser relative */}
      <div className="relative">
        {/* ✅ SELO */}
        {(e as any).isPremium && (
          <div className="absolute left-0 top-0 z-10 flex items-center gap-1 rounded-full border border-white/20 bg-black/60 px-3 py-1">
            <span className="text-xs">⭐</span>
            <span className="text-[11px] font-semibold uppercase tracking-wide text-white">
              Anúncio Premium
            </span>
          </div>
        )}


        <div className="w-full md:aspect-[16/9] lg:aspect-square overflow-hidden">
          <ImageCarousel images={images} alt={e.title} />
        </div>

      </div>

      <div className="p-2">
        <div className="text-2xl font-extrabold tracking-tight text-white">{e.title}</div>

        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-white/70">
          <span>{e.city}</span>
          <span>•</span>
          <span>{e.dateLabel}</span>
          {e.distanceLabel ? (
            <>
              <span>•</span>
              <span>{e.distanceLabel}</span>
            </>
          ) : null}
        </div>

        {!!(e.tags || []).length ? (
          <div className="mt-2 flex flex-wrap gap-2">
            {(e.tags || []).slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/80"
              >
                {t}
              </span>
            ))}
          </div>
        ) : null}

        {/* Botões (sem Detalhes) */}
        <div className="mt-2 grid grid-cols-2 gap-3">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-white/10 bg-white/5 py-3 text-center text-sm font-semibold text-white/90 hover:bg-white/10"
          >
            Google Maps
          </a>
          <a
            href={`/evento/${e.id}`}
            className="rounded-2xl border border-white/10 bg-white/5 py-3 text-center text-sm font-semibold text-white/90 hover:bg-white/10"
          >
            Ver Detalhes
          </a>
        </div>


      </div>
    </GlassCard>
  );
}