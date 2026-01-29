"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { auth, db, googleProvider } from "@/lib/firebase";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import {
  collection,
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  orderBy,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";

type OrganizerDoc = {
  displayName?: string;
  email?: string;
  status?: "pending" | "approved" | "blocked";
};

type EventDoc = {
  id: string;
  name?: string;
  city?: string;
  venue?: string;
  startAt?: string;
  status?: "draft" | "pending" | "published";
  adminNote?: string;
  coverUrl?: string;
};

function formatDate(iso?: string) {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString();
}

function StatusPill({ status }: { status?: string }) {
  const s = status ?? "draft";
  const cls =
    s === "published"
      ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
      : s === "pending"
      ? "border-yellow-400/30 bg-yellow-500/10 text-yellow-200"
      : "border-white/15 bg-white/5 text-white/70";

  return (
    <span className={`text-xs rounded-full border px-2 py-1 ${cls}`}>
      {s}
    </span>
  );
}

export default function OrganizerPage() {
  const [user, setUser] = useState<any>(null);
  const [org, setOrg] = useState<OrganizerDoc | null>(null);
  const [checking, setChecking] = useState(true);
  const [events, setEvents] = useState<EventDoc[]>([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u ?? null);
      setEvents([]);
      setOrg(null);

      if (!u) {
        setChecking(false);
        return;
      }

      const orgRef = doc(db, "organizers", u.uid);
      const snap = await getDoc(orgRef);

      if (!snap.exists()) {
        await setDoc(orgRef, {
          displayName: u.displayName ?? "",
          email: u.email ?? "",
          status: "pending",
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setOrg({ displayName: u.displayName, email: u.email, status: "pending" });
      } else {
        setOrg(snap.data() as any);
      }

      setChecking(false);
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "events"),
      where("organizerId", "==", user.uid),
      orderBy("startAt", "asc")
    );

    const unsub = onSnapshot(q, (snap) => {
      setEvents(
        snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }))
      );
    });

    return () => unsub();
  }, [user]);

  async function login() {
    await signInWithPopup(auth, googleProvider);
  }
  async function logout() {
    await signOut(auth);
  }

  const status = org?.status ?? "pending";

  const grouped = useMemo(() => {
    const draft = events.filter((e) => (e.status ?? "draft") === "draft");
    const pending = events.filter((e) => e.status === "pending");
    const published = events.filter((e) => e.status === "published");
    return { draft, pending, published };
  }, [events]);

  if (checking) {
    return <div className="min-h-screen bg-neutral-950 text-white p-10">Carregando…</div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6">
        <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl">
          <h1 className="text-3xl font-semibold tracking-tight">Organizer • FESTANAAA</h1>
          <p className="mt-2 text-white/70">Entre com Google para cadastrar seus eventos.</p>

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

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Painel Organizer</h1>
            <p className="mt-1 text-white/70">{user.email}</p>
            <div className="mt-2 inline-flex items-center gap-2">
              <span className="text-white/60 text-sm">Status do organizer:</span>
              <StatusPill status={status} />
            </div>

            {status !== "approved" && (
              <p className="mt-2 text-sm text-white/60">
                Seu cadastro está <b>pendente</b>. Um admin precisa aprovar para você publicar eventos.
              </p>
            )}
          </div>

          <div className="flex gap-3">
            <Link
              href="/organizer/new"
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 hover:bg-white/10 transition"
            >
              + Novo evento
            </Link>
            <button
              onClick={logout}
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 hover:bg-white/10 transition"
            >
              Sair
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Section title="Drafts" items={grouped.draft} />
          <Section title="Pendentes" items={grouped.pending} />
          <Section title="Publicados" items={grouped.published} />
        </div>
      </div>
    </div>
  );

  function Section({ title, items }: { title: string; items: EventDoc[] }) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <span className="text-white/50 text-sm">{items.length}</span>
        </div>

        {items.length === 0 ? (
          <p className="mt-3 text-white/60">Nada aqui ainda ✨</p>
        ) : (
          <div className="mt-4 space-y-3">
            {items.map((e) => (
              <Link
                key={e.id}
                href={`/organizer/edit/${e.id}`}
                className="block rounded-2xl border border-white/10 bg-black/20 p-4 hover:bg-white/5 transition"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="font-semibold">{e.name ?? "(Sem título)"}</div>
                  <StatusPill status={e.status} />
                </div>
                <div className="mt-1 text-sm text-white/70">
                  {e.city ?? ""} • {formatDate(e.startAt)}
                </div>

                {e.adminNote ? (
                  <div className="mt-2 text-xs text-white/60">
                    <span className="text-white/50">Nota do admin:</span> {e.adminNote}
                  </div>
                ) : null}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }
}
