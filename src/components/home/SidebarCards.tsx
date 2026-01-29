import * as React from "react";
import Link from "next/link";



export function PromoteCard() {
  return (
    <GlassCard className="p-6">
      <div className="text-2xl font-extrabold text-white leading-tight">
        Promova seu evento
        <br />
        no Radar Festana!
      </div>

      <p className="mt-3 text-base text-white/70">
        Destaque seu evento e alcance mais pessoas da comunidade.
      </p>

      <Link
        href="/criar-evento"
        className="mt-5 inline-flex w-full justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-base font-semibold text-white/90 hover:bg-white/10"
      >
        Quero promover
      </Link>
    </GlassCard>
  );
}

export function CitiesCard() {
  const items = [
    ["Nagoya", 4],
    ["Hamamatsu", 3],
    ["Toyota", 5],
    ["Toyohashi", 2],
  ] as const;

  return (
    <GlassCard className="p-6">
      <div className="text-lg font-extrabold text-white">Cidades populares</div>

      <div className="mt-4 space-y-3">
        {items.map(([name, count]) => (
          <div key={name} className="flex items-center justify-between">
            <span className="text-base font-semibold text-white/85">{name}</span>
            <span className="text-base text-white/55">{count}</span>
          </div>
        ))}
      </div>

      <Link href="/events" className="mt-5 inline-flex text-base text-white/70 hover:text-white">
        Ver eventos →
      </Link>
    </GlassCard>
  );
}

export function AdCard() {
  return (
    <GlassCard className="overflow-hidden">
      <div className="bg-gradient-to-br from-yellow-400/90 via-orange-400/90 to-pink-500/80 p-7">
        <div className="text-3xl font-black text-black/80 leading-none">
          Anuncie
          <br />
          aqui
        </div>
        <div className="mt-3 text-base text-black/70">
          Espaço para banner / parceria
        </div>
      </div>
    </GlassCard>
  );
}
