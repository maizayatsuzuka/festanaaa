"use client";

import { useEffect, useMemo, useState } from "react";
import { auth, db, googleProvider } from "@/lib/firebase";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
  where,
  serverTimestamp,
} from "firebase/firestore";

type EventDoc = {
  id: string;
  name?: string;        // era title
  city?: string;
  venue?: string;
  priceText?: string;   // era price
  startAt?: any;        // Timestamp | Date | string
  status?: "draft" | "pending" | "published";
  organizerId?: string;
  organizerName?: string;
  organizerEmail?: string;
  description?: string;
  ticketUrl?: string;
  coverUrl?: string;
  adminNote?: string;
};


function formatDate(value?: any) {
  if (!value) return "";

  try {
    // Firestore Timestamp tem toDate()
    const d =
      typeof value?.toDate === "function"
        ? value.toDate()
        : value instanceof Date
          ? value
          : new Date(value);

    if (isNaN(d.getTime())) return String(value);
    return d.toLocaleString();
  } catch {
    return String(value);
  }
}


export default function AdminPage() {
  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);

  const [pending, setPending] = useState<EventDoc[]>([]);
  const [selected, setSelected] = useState<EventDoc | null>(null);
  const [note, setNote] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u ?? null);
      setSelected(null);
      setNote("");

      if (!u) {
        setIsAdmin(false);
        setChecking(false);
        return;
      }

      // checa admins/{uid}
      const adminRef = doc(db, "admins", u.uid);
      const adminSnap = await getDoc(adminRef);
      setIsAdmin(adminSnap.exists());
      setChecking(false);
    });

    return () => unsub();
  }, []);

  // realtime: eventos pendentes
  useEffect(() => {
    if (!user || !isAdmin) return;

    const q = query(
      collection(db, "events"),
      where("status", "==", "pending"),
      orderBy("startAt", "asc")
    );

    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: EventDoc[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as any),
        }));
        setPending(list);
        // se o selecionado sumiu (aprovado/rejeitado), limpa
        if (selected && !list.find((x) => x.id === selected.id)) {
          setSelected(null);
          setNote("");
        }
      },
      (err) => {
        console.error(err);
        alert(err?.message ?? "Erro ao ler pendentes");
      }
    );

    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, isAdmin]);

  const total = pending.length;

  async function login() {
    await signInWithPopup(auth, googleProvider);
  }

  async function logout() {
    await signOut(auth);
  }

  async function approve(eventId: string) {
    const ref = doc(db, "events", eventId);
    await updateDoc(ref, {
      status: "published",
      adminNote: note.trim() || "",
      approvedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    setNote("");
  }

  async function requestChanges(eventId: string) {
    const ref = doc(db, "events", eventId);
    await updateDoc(ref, {
      status: "draft",
      adminNote: note.trim() || "Ajustes solicitados pelo admin.",
      updatedAt: serverTimestamp(),
    });
    setNote("");
  }

  async function reject(eventId: string) {
    const ok = confirm("Tem certeza que quer REJEITAR e apagar esse evento?");
    if (!ok) return;
    await deleteDoc(doc(db, "events", eventId));
    setNote("");
  }

  if (checking) {
    return <div className="min-h-screen bg-neutral-950 text-white p-10">Carregando…</div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6">
        <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl">
          <h1 className="text-3xl font-semibold tracking-tight">Admin • FESTANAAA</h1>
          <p className="mt-2 text-white/70">Entre com Google para revisar eventos pendentes.</p>

          <button
            onClick={login}
            className="mt-6 w-full rounded-2xl bg-white text-black font-medium py-3 hover:opacity-90 transition"
          >
            Entrar com Google
          </button>
        </div>
      </div>
    );
  }

  // logou mas não é admin
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6">
        <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl">
          <h1 className="text-2xl font-semibold">Acesso negado</h1>
          <p className="mt-2 text-white/70">
            Seu usuário <b>{user.email}</b> não está na coleção <b>admins</b>.
          </p>
          <p className="mt-2 text-white/50 text-sm">
            Dica: Firestore → crie <b>admins/{SEU_UID}</b> com campo <b>role: "owner"</b>.
          </p>

          <button
            onClick={logout}
            className="mt-6 rounded-xl border border-white/15 bg-white/5 px-4 py-2 hover:bg-white/10 transition"
          >
            Sair
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Painel Admin FESTANAAA</h1>
            <p className="mt-1 text-white/70">{user.email}</p>
            <p className="text-white/50 text-sm">Pendentes: {total}</p>
          </div>

          <button
            onClick={logout}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 hover:bg-white/10 transition"
          >
            Sair
          </button>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          {/* Lista pendentes */}
          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-xl">
              <h2 className="text-lg font-semibold">Eventos pendentes</h2>

              {pending.length === 0 ? (
                <p className="mt-3 text-white/60">Nenhum evento aguardando aprovação ✨</p>
              ) : (
                <div className="mt-4 space-y-3">
                  {pending.map((e) => {
                    const active = selected?.id === e.id;
                    return (
                      <button
                        key={e.id}
                        onClick={() => {
                          setSelected(e);
                          setNote(e.adminNote ?? "");
                        }}
                        className={[
                          "w-full text-left rounded-2xl border p-4 transition",
                          active
                            ? "border-white/25 bg-white/10 ring-1 ring-white/20"
                            : "border-white/10 bg-black/20 hover:bg-white/5"
                        ].join(" ")}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="font-semibold">{e.name ?? "(Sem título)"}</div>
                          <span className="text-xs rounded-full border border-yellow-400/30 bg-yellow-500/10 px-2 py-1 text-yellow-300">
                            pending
                          </span>

                        </div>
                        <div className="mt-1 text-sm text-white/70">
                          {e.city ?? ""} • {formatDate(e.startAt)}
                        </div>
                        <div className="mt-1 text-xs text-white/50">
                          {e.organizerEmail ?? ""}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Detalhes */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl">
              {!selected ? (
                <div className="text-white/70">Selecione um evento pendente à esquerda 👈</div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-2xl font-semibold">{selected.name ?? "(Sem título)"}</h2>
                      <p className="mt-1 text-white/70">
                        {selected.city ?? ""} • {selected.venue ?? ""} • {formatDate(selected.startAt)}
                      </p>
                      <p className="text-white/50 text-sm">
                        Organizer: {selected.organizerName ?? ""} ({selected.organizerEmail ?? ""})
                      </p>
                      <p className="text-white/50 text-xs">Event ID: {selected.id}</p>
                    </div>
                  </div>
                  {selected.coverUrl ? (
                    <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/10">
                      <img
                        src={selected.coverUrl}
                        alt="Capa do evento"
                        className="h-56 w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    </div>

                  ) : (
                    <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4 text-white/60">
                      Sem imagem de capa.
                    </div>
                  )}
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="text-sm text-white/60">Preço</div>
                      <div className="mt-1">{selected.priceText ?? "-"}</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="text-sm text-white/60">Ingresso</div>
                      <div className="mt-1 break-all text-white/80">{selected.ticketUrl ?? "-"}</div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="text-sm text-white/60">Descrição</div>
                    <div className="mt-2 whitespace-pre-wrap text-white/85">
                      {selected.description ?? "-"}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="text-sm text-white/70">Nota do Admin (vai junto pro organizer)</label>
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      rows={3}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-white/25"
                      placeholder="Ex: Ajustar horário / adicionar link de ingresso / corrigir endereço…"
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      onClick={() => approve(selected.id)}
                      className="rounded-2xl bg-white text-black font-semibold px-5 py-3 hover:opacity-90"
                    >
                      ✅ Aprovar e Publicar
                    </button>

                    <button
                      onClick={() => requestChanges(selected.id)}
                      className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 hover:bg-white/10"
                    >
                      ✍️ Pedir ajustes (volta pra draft)
                    </button>

                    <button
                      onClick={() => reject(selected.id)}
                      className="rounded-2xl border border-red-400/30 bg-red-500/10 px-5 py-3 hover:bg-red-500/20"
                    >
                      ❌ Rejeitar (apagar)
                    </button>
                  </div>

                  <p className="mt-3 text-xs text-white/50">
                    Ao pedir ajustes, o organizer pode editar e reenviar (draft → pending).
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
