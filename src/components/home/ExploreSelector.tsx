"use client";

import { useRouter } from "next/navigation";

type ExploreKey = "" | "events" | "bars" | "restaurants";

const OPTIONS: Array<{
  key: Exclude<ExploreKey, "">;
  label: string;
  href: string;
}> = [
  { key: "events", label: "Eventos", href: "/eventos" },
  { key: "bars", label: "Bares", href: "/bares" },
  { key: "restaurants", label: "Restaurantes", href: "/restaurantes" },
];

const SELECT_CLASS =
  "w-full h-8 rounded-2xl border border-white/10 bg-white/5 bg-none " +
  "px-4 pr-10 text-white/90 outline-none " +
  "focus:border-white/20 focus:ring-2 focus:ring-white/10 " +
  "appearance-none lg:w-[320px] xl:w-[360px]";

const WRAP_CLASS = "flex items-center gap-3 mt-3";
const LABEL_CLASS = "min-w-[72px] text-sm text-white/60 shrink-0";

export default function ExploreSelector({
  value,
  onChange,
}: {
  value: ExploreKey;
  onChange: (v: ExploreKey) => void;
}) {
  const router = useRouter();

  return (
    <div className={WRAP_CLASS}>
      <span className={LABEL_CLASS}>Encontre</span>

      {/* 🔑 mobile: ocupa tudo | desktop: não expande */}
      <div className="relative w-full flex-1 lg:w-auto lg:flex-none">
        <select
          value={value}
          onChange={(e) => {
            const v = e.target.value as ExploreKey;
            onChange(v);

            if (!v) return;

            const opt = OPTIONS.find((o) => o.key === v);
            if (opt?.href) router.push(opt.href);
          }}
          className={SELECT_CLASS}
        >
          <option value="" disabled className="bg-[#050b1a]">
            Selecione
          </option>

          {OPTIONS.map((o) => (
            <option key={o.key} value={o.key} className="bg-[#050b1a]">
              {o.label}
            </option>
          ))}
        </select>

        {/* seta custom (agora fica “dentro” do select no desktop também) */}
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/50">
          ▾
        </span>
      </div>
    </div>
  );
}
