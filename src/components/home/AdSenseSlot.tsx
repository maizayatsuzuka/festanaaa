import { GlassCard } from "./GlassCard";

export default function AdSenseSlot() {
  return (
    <GlassCard className="p-4">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-white/80">Publicidade</div>
        <span className="text-[10px] text-white/40">AdSense</span>
      </div>

      <div className="mt-3 h-[600px] w-full rounded-2xl border border-white/10 bg-black/20 grid place-items-center text-xs text-white/45">
        Espaço para AdSense (300x600)
      </div>
    </GlassCard>
  );
}
