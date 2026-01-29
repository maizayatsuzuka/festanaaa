import * as React from "react";
import Link from "next/link";


export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden pb-[env(safe-area-inset-bottom)]">
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <div className="mx-auto max-w-6xl px-4 pb-4">
          <div className="rounded-2xl border border-white/10 bg-black/50 backdrop-blur-xl shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
            <div className="grid grid-cols-3">
              <Link href="/" className="py-3 text-center text-white/90">
                <div className="text-xl">📡</div>
                <div className="text-xs font-semibold">Radar</div>
              </Link>

              <Link href="/events" className="py-3 text-center text-white/90">
                <div className="text-xl">🎫</div>
                <div className="text-xs font-semibold">Eventos</div>
              </Link>

              <Link href="/criar-evento" className="py-3 text-center text-white/90">
                <div className="text-xl">➕</div>
                <div className="text-xs font-semibold">Criar</div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}


