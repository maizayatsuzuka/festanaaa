import * as React from "react";
import Link from "next/link";


export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-gradient-to-r from-[#5b2cff] to-[#1b4bff]">
      <div className="bg-gradient-to-r from-[#7b2cff] via-[#2b66ff] to-[#0b1a3a]">
        <div className="mx-auto max-w-6xl px-4 py-2">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-col leading-none">
              <span className="text-2xl font-extrabold tracking-wide">
                RADAR
              </span>
              <span className="text-base font-semibold tracking-wide text-white/80 -mt-1">
                festana
              </span>
            </div>


            <nav className="hidden items-center gap-7 text-white/90 md:flex">
              <Link href="/eventos" className="hover:text-white">
                Eventos
              </Link>
              <Link href="/cidades" className="hover:text-white">
                Cidades
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/cadastrar-evento"
                className="rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-white/95 backdrop-blur hover:bg-white/15"
              >
                Cadastrar Evento
              </Link>
              <Link
                href="/login"
                className="rounded-2xl border border-white/20 bg-white/10 px-3 py-2 text-sm md:px-4 md:py-2.5"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}