"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

const FAKE_EVENTS = [
  {
    name: "Noite de Samba & Forró",
    city: "Tokyo",
    venue: "Shibuya Club",
    startAt: new Date("2026-02-14T19:00:00+09:00"),
    priceText: "¥2,500 + 1 drink",
    category: "forro",
    description: "Forró + samba com DJ e banda ao vivo. Chegue cedo ✨",
    ticketUrl: "https://example.com/ingressos",
    coverUrl: "", // deixa vazio pra simular sem imagem
  },
  {
    name: "Bossa Nova Live",
    city: "Yokohama",
    venue: "Minato Mirai Jazz Bar",
    startAt: new Date("2026-02-20T20:00:00+09:00"),
    priceText: "¥3,000",
    category: "jazz",
    description: "Voz e violão. Clima intimista.",
    ticketUrl: "https://example.com/bossa",
    coverUrl: "",
  },
  {
    name: "Funk Carioca Night",
    city: "Tokyo",
    venue: "Roppongi Lounge",
    startAt: new Date("2026-03-01T23:30:00+09:00"),
    priceText: "¥2,000",
    category: "funk", // vamos adicionar essa categoria já já
    description: "Baile funk + hits BR. 18+",
    ticketUrl: "https://example.com/funk",
    coverUrl: "",
  },
  {
    name: "Sertanejo & Churrasco",
    city: "Nagoya",
    venue: "Brazil House",
    startAt: new Date("2026-03-08T15:00:00+09:00"),
    priceText: "¥3,500 (inclui comida)",
    category: "sertanejo",
    description: "Churrasco + sertanejo ao vivo. Família bem-vinda.",
    ticketUrl: "https://example.com/sertanejo",
    coverUrl: "",
  },
  {
    name: "Hip Hop BR Session",
    city: "Osaka",
    venue: "Namba Studio",
    startAt: new Date("2026-03-12T19:30:00+09:00"),
    priceText: "¥1,800",
    category: "hiphop",
    description: "Rimas, cypher e open mic.",
    ticketUrl: "https://example.com/hiphop",
    coverUrl: "",
  },
];

export default function SeedPage() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<string>("");

  async function seed() {
    setLoading(true);
    setDone("");
    try {
      const col = collection(db, "events");
      for (const e of FAKE_EVENTS) {
        await addDoc(col, {
          ...e,
          status: "published",
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          // opcional: marca como "fake"
          isDemo: true,
        });
      }
      setDone("✅ Eventos fictícios criados!");
    } catch (err: any) {
      console.error(err);
      setDone("❌ Erro: " + (err?.message ?? "desconhecido"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-10">
      <h1 className="text-3xl font-semibold">Seed FESTANAAA</h1>
      <p className="mt-2 text-white/70">
        Cria eventos fictícios como <b>published</b> no Firestore.
      </p>

      <button
        onClick={seed}
        disabled={loading}
        className="mt-6 rounded-2xl bg-white text-black font-semibold px-5 py-3 hover:opacity-90 disabled:opacity-50"
      >
        {loading ? "Criando..." : "Criar eventos fictícios"}
      </button>

      {done ? <div className="mt-6 text-white/80">{done}</div> : null}
    </div>
  );
}
