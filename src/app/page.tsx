"use client";

import * as React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { EventCard } from "@/components/home/EventCard";
import StyleSelector from "@/components/home/StyleSelector";
import CitySelector from "@/components/home/CitySelector";
import Header from "@/components/home/Header";
import AdSenseSlot from "@/components/home/AdSenseSlot";
import FakeAdSense from "@/components/ads/FakeAdSense";
import { useRouter } from "next/navigation";

// ⚠️ NÃO importa ExploreSelector aqui, porque vamos carregar via dynamic (sem SSR)

type EventItem = {
  id: string;
  title: string;
  city: string;
  dateLabel: string; // "20 Apr · 22:00"
  startAt?: Date | string | number; // pode virar Timestamp/ISO depois
  imageUrl?: string;
  distanceLabel?: string;
  tags?: string[];
  isFree?: boolean;
  isFeatured?: boolean;
  imageUrls?: string[];

  // ✅ usado para ordenar e para o selo (vem do banco no futuro)
  isPremium?: boolean;
};

type ExploreKey = "" | "events" | "bars" | "restaurants";

const CATEGORIES = [
  { key: "sertanejo", label: "Bailão Sertanejo", city: "Hamamatsu" },
  { key: "eletronica", label: "Festa Eletrônica", city: "Shizuoka" },
  { key: "rodizio", label: "Rodízio", city: "Toyota" },
  { key: "cosplay", label: "Cospei", city: "Nagoya" },
  { key: "forro", label: "Forró", city: "Toyohashi" },
  { key: "brasileira", label: "Festa Brasileira", city: "Otzumi" },
];

function cn(...s: Array<string | false | undefined | null>) {
  return s.filter(Boolean).join(" ");
}

function toMillis(v: any): number {
  if (!v) return Number.POSITIVE_INFINITY;

  // Firestore Timestamp (se no futuro você usar)
  if (typeof v?.toMillis === "function") return v.toMillis();
  if (typeof v?.toDate === "function") return v.toDate().getTime();

  // Date
  if (v instanceof Date) return v.getTime();

  // string/number
  const ms = Date.parse(String(v));
  return Number.isFinite(ms) ? ms : Number.POSITIVE_INFINITY;
}

/**
 * Mock apenas para layout. Aqui NÃO tem sort!
 */
function useEventsMock() {
  const [loading, setLoading] = React.useState(true);
  const [events, setEvents] = React.useState<EventItem[]>([]);

  React.useEffect(() => {
    const t = setTimeout(() => {
      setEvents([
        {
          id: "ad-premium-001",
          title: "FESTANA NIGHT • Edição Neon (Anúncio Premium)",
          city: "Nagoya",
          dateLabel: "10 May · 21:00",
          startAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 12), // daqui 12 dias
          distanceLabel: "a 4 km de você",
          tags: ["Balada", "Eletrônica", "Premium"],
          isPremium: true,

          // ✅ Carrossel (4 imagens)
          imageUrls: [
            // 1) palco neon / crowd
            "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=70",
            // 2) lasers / DJ
            "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1600&q=70",
            // 3) luz roxa / show
            "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1600&q=70",
            // 4) festa / vibe
            "https://images.unsplash.com/photo-1521337581100-8ca9a73a5a30?auto=format&fit=crop&w=1600&q=70",
          ],
          // opcional (se seu maps usa venue)
          venue: "Club Mirage",
        },
        {
          id: "1",
          title: "Bailão Sertanejo – Edição Especial",
          city: "Toyohashi",
          dateLabel: "20 Apr · 22:00",
          imageUrl:
            "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1600&q=70",
          tags: ["Sertanejo", "Festa"],
          distanceLabel: "a 12 km de você",
          // ✅ marque um premium para você ver o selo funcionar
          isPremium: true,
          // ✅ se quiser, pode deixar como featured no futuro, mas não vamos renderizar separado
          isFeatured: true,
          // ✅ data real (pra sort funcionar)
          startAt: "2026-04-20T22:00:00+09:00",
        },
        {
          id: "2",
          title: "Baile – Edição Especial",
          city: "Toyohashi",
          dateLabel: "21 Apr · 21:00",
          imageUrl:
            "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1600&q=70",
          tags: ["Festa"],
          startAt: "2026-04-21T21:00:00+09:00",
        },
        {
          id: "3",
          title: "Estância de Japan",
          city: "Fortsuânia",
          dateLabel: "19 Apr · 03:00",
          imageUrl:
            "https://images.unsplash.com/photo-1521337581100-8ca9a73a5a30?auto=format&fit=crop&w=1600&q=70",
          tags: ["Show"],
          isFree: true,
          startAt: "2026-04-19T03:00:00+09:00",
        },
      ]);
      setLoading(false);
    }, 450);

    return () => clearTimeout(t);
  }, []);

  return { loading, events };
}

function GlassCard(props: React.PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.45)]",
        props.className
      )}
    >
      {props.children}
    </div>
  );
}


function Sidebar({
  popularCities,
  onPickCity,
}: {
  popularCities: Array<[string, number]>;
  onPickCity: (city: string) => void;
}) {
  const router = useRouter();

  const ads = [
    {
      id: "sakura-beauty",
      title: "Sakura Beauty",
      subtitle: "Corte + hidratação • cupom FESTANA10",
      city: "Toyota",
      cta: "Ver oferta",
      href: "/anuncios/sakura-beauty",
    },
    {
      id: "brazil-house",
      title: "Brazil House",
      subtitle: "Feijoada sábado • reservas abertas",
      city: "Nagoya",
      cta: "Abrir",
      href: "/anuncios/brazil-house",
    },
    {
      id: "trend-jp",
      title: "Trend JP",
      subtitle: "Roupas & acessórios • entrega no Japão",
      city: "Hamamatsu",
      cta: "Conferir",
      href: "/anuncios/trend-jp",
    },
  ];

  return (
    <div className="space-y-6">
      {/* ================= PUBLICIDADE PREMIUM ================= */}
      <Link
        href="/anuncios/kira-gym"
        aria-label="Abrir anúncio premium Kira Gym"
        className="block focus:outline-none"
      >
        <GlassCard className="p-6 relative overflow-hidden cursor-pointer transition hover:scale-[1.01]">
          {/* Glow premium */}
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-fuchsia-500/30 via-purple-500/25 to-cyan-400/10 blur-3xl" />
          <div className="absolute inset-0 rounded-3xl ring-1 ring-white/10" />

          <div className="relative">
            <div className="flex items-start justify-between gap-3">
              <div className="leading-tight">
                <div className="inline-flex items-center gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white/90">
                    🏋️‍♀️
                  </span>

                  <div>
                    <div className="text-[11px] text-white/55">
                      Anúncio Premium
                    </div>
                    <div className="text-xl font-extrabold text-white">
                      KIRA GYM
                    </div>
                  </div>
                </div>

                <div className="mt-3 text-sm text-white/70">
                  Musculação • Aeróbico • Personal
                  <span className="text-white/45"> · Nagoya</span>
                </div>
              </div>

              <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/80">
                ⭐ Topo
              </span>
            </div>

            {/* Chips */}
            <div className="mt-4 flex flex-wrap gap-2">
              {["24h", "Vestiário", "Personal", "Ar-condicionado"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] font-semibold text-white/75"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="text-sm font-semibold text-white/90">
                Mensalidade a partir de{" "}
                <span className="text-white">¥6.980</span>
              </div>
              <div className="mt-1 text-xs text-white/55">
                Matrícula grátis por tempo limitado + avaliação física.
              </div>
            </div>

            {/* Botão interno (não quebra o Link pai) */}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                router.push("/anuncios/kira-gym");
              }}
              className="mt-5 inline-flex w-full justify-center rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-extrabold text-white hover:bg-white/15"
            >
              Ganhe 7 dias grátis →
            </button>

            <div className="mt-3 text-[11px] text-white/40 text-center">
              Patrocinado • Radar Festana
            </div>
          </div>
        </GlassCard>
      </Link>

      {/* ================= LISTA DE ANÚNCIOS ================= */}
      <GlassCard className="p-6">
        <div className="flex items-center justify-between">
          <div className="text-lg font-extrabold text-white">Publicidade</div>
          <span className="text-xs text-white/50">Patrocinado</span>
        </div>

        <div className="mt-4 space-y-3">
          {ads.map((ad) => (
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
                      AD
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-white/60 line-clamp-2">
                    {ad.subtitle}
                  </p>

                  <p className="mt-2 text-[11px] text-white/45">{ad.city}</p>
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

        <Link
          href="/anunciar"
          className="mt-5 inline-flex w-full justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/90 hover:bg-white/10"
        >
          Anunciar no Radar →
        </Link>
      </GlassCard>

      {/* ================= CIDADES POPULARES ================= */}
      <GlassCard className="p-6">
        <div className="text-lg font-extrabold text-white">Cidades populares</div>

        <div className="mt-4 space-y-2">
          {popularCities.length ? (
            popularCities.map(([name, count]) => (
              <button
                key={name}
                type="button"
                onClick={() => onPickCity(name)}
                className="w-full rounded-2xl px-2 py-2 flex items-center justify-between text-white/80 hover:bg-white/5 hover:text-white transition"
              >
                <span className="font-semibold">{name}</span>
                <span className="text-white/55">{count}</span>
              </button>
            ))
          ) : (
            <div className="text-sm text-white/55">
              Sem dados de cidades ainda.
            </div>
          )}
        </div>

        <Link
          href="/cidades"
          className="mt-5 inline-flex text-sm text-white/70 hover:text-white"
        >
          Ver todas →
        </Link>
      </GlassCard>
    </div>
  );
}


const ExploreSelectorClient = dynamic(
  () => import("@/components/home/ExploreSelector"),
  { ssr: false }
);

function eventosEncontradosLabel(n: number) {
  if (n === 0) return "nenhum evento encontrado!";
  if (n === 1) return "1 evento encontrado!";
  return `${n} eventos encontrados!`;
}

/* =========================
   HOME RADAR
========================= */
function HomeRadar() {
  const { loading, events } = useEventsMock();

  // selectors
  const [style, setStyle] = React.useState<string>("Todos");
  const [city, setCity] = React.useState<string>("Todas");
  const [explore, setExplore] = React.useState<ExploreKey>("");

  // styles fixos por enquanto
  const styles = React.useMemo(
    () => ["Todos", "Sertanejo", "Funk", "Balada", "Forró", "Pagode", "Eletrônica", "Brega", "Hip Hop"],
    []
  );

  // ExploreSelector com ssr false (pra evitar mismatch)
  const ExploreSelectorClient = React.useMemo(
    () =>
      dynamic(() => import("@/components/home/ExploreSelector"), {
        ssr: false,
      }),
    []
  );

  // cidades do banco (derivadas dos eventos)
  const cities = React.useMemo(() => {
    const set = new Set<string>();
    (events || []).forEach((e) => e.city && set.add(e.city));
    return ["Todas", ...Array.from(set).slice(0, 30)];
  }, [events]);

  // filtros
  const filtered = React.useMemo(() => {
    let list = [...(events || [])];

    if (style !== "Todos") {
      list = list.filter((e) => (e.tags || []).some((t) => t === style));
    }

    if (city !== "Todas") {
      list = list.filter((e) => e.city === city);
    }

    return list;
  }, [events, style, city]);

  // ordenar: premium primeiro, depois data mais próxima primeiro
  const sorted = React.useMemo(() => {
    const list = [...filtered];

    list.sort((a, b) => {
      const ap = a.isPremium ? 1 : 0;
      const bp = b.isPremium ? 1 : 0;

      if (bp !== ap) return bp - ap;

      const ams = Math.min(
        toMillis(a.startAt),
        toMillis(a.startsAt),
        toMillis(a.date),
        toMillis(a.eventDate)
      );
      const bms = Math.min(
        toMillis(b.startAt),
        toMillis(b.startsAt),
        toMillis(b.date),
        toMillis(b.eventDate)
      );

      return ams - bms; // mais próximo primeiro
    });

    return list;
  }, [filtered]);

  // pegar o 1º premium do feed pra aplicar selo (somente nele)
  const firstPremiumId = React.useMemo(() => {
    const first = sorted.find((e) => e.isPremium);
    return first?.id ?? "";
  }, [sorted]);

  // cidades populares: contagem dinâmica com base no filtered (ou events, se preferir global)
  const popularCities = React.useMemo(() => {
    const map = new Map<string, number>();
    filtered.forEach((e) => {
      if (!e.city) return;
      map.set(e.city, (map.get(e.city) ?? 0) + 1);
    });

    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
  }, [filtered]);

  return (
    <div className="bg-[#050b1a] text-white">
      {/* Container com scroll (sem barra se você tiver .no-scrollbar) */}
      <div className="h-[100svh] overflow-y-auto no-scrollbar">
        <Header />

        <div className="relative">
          {/* glow bg */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#5b2cff]/40 via-[#123cff]/20 to-transparent" />
          <div className="absolute inset-0 -z-10 opacity-60 blur-3xl">
            <div className="mx-auto mt-[-140px] h-[420px] max-w-6xl rounded-full bg-gradient-to-r from-purple-500/40 via-blue-500/40 to-cyan-500/20" />
          </div>

          <main className="mt-0 space-y-4 px-4 pb-10">
            {/* filtros */}
            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.45)] p-4">
              <div className="grid gap-0 md:gap-4 lg:grid-cols-3 lg:items-end">
                <StyleSelector style={style} setStyle={setStyle} styles={styles} />

                {events?.length ? (
                  <CitySelector city={city} setCity={setCity} cities={cities} />
                ) : (
                  <div className="hidden lg:block" />
                )}

                <ExploreSelectorClient value={explore} onChange={setExplore} />
              </div>
            </div>

            {/* contador + estado do filtro */}
            <div className="flex items-center justify-between px-1">
              <div className="text-sm text-white/70">{eventosEncontradosLabel(sorted.length)}</div>

              <div className="hidden sm:block text-xs text-white/45">
                {city !== "Todas" ? `Cidade: ${city}` : "Todas as cidades"}
              </div>
            </div>

            {/* GRID PRINCIPAL:
                - desktop: 3 colunas (AdSense | Feed | Sidebar)
                - mobile: 1 coluna
            */}
            <div className="mt-2 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* ESQUERDA: AdSense (só desktop) */}
              <aside className="hidden lg:block lg:col-span-2">
                <div className="sticky top-24 space-y-6">
                  <AdSenseSlot height={600} />
                </div>
              </aside>

              {/* ✅ CENTRO: Feed */}
              <div className="lg:col-span-7 space-y-6 min-w-0">
                <div className="mx-auto w-full max-w-[660px]">
                  {/* Feed em grade no desktop (instagram-like) */}
                  <div className="grid grid-cols-1 gap-6">

                    {loading ? (
                      <>
                        <GlassCard className="h-72 w-full" />
                        <GlassCard className="h-72 w-full" />
                      </>
                    ) : (
                      sorted.map((e) => (
                        <EventCard
                          key={e.id}
                          e={{
                            ...e,
                            // ✅ selo só no primeiro premium
                            isPremium: Boolean(e.isPremium) && e.id === firstPremiumId,
                          }}
                        />
                      ))
                    )}
                  </div>
                </div>

                {/* Sidebar aparece no mobile aqui embaixo */}
                <div className="lg:hidden space-y-6">
                  <Sidebar
                    popularCities={popularCities}
                    onPickCity={(c) => setCity(c)}
                  />
                </div>

                <div className="pt-2">
                  <Link
                    href="/events"
                    className="inline-flex w-full justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-base font-semibold text-white/90 hover:bg-white/10"
                  >
                    Ver todos os eventos →
                  </Link>
                </div>
              </div>

              {/* ✅ DIREITA: Sidebar (desktop) */}
              <aside className="hidden lg:block lg:col-span-3">
                <div className="sticky top-24 space-y-6">
                  <Sidebar
                    popularCities={popularCities}
                    onPickCity={(c) => setCity(c)}
                  />
                </div>
              </aside>
            </div>

            {/* dica rápida (opcional):
                Para deixar os cards "flyer instagram" QUADRADOS no desktop,
                ajuste no EventCard:
                - Envolva a imagem com: <div className="lg:aspect-square ...">
            */}
          </main>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return <HomeRadar />;
}
