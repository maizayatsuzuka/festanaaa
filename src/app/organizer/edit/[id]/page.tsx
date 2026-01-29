"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, serverTimestamp, updateDoc } from "firebase/firestore";
import EventForm from "@/components/EventForm";

export default function EditEventPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    return onAuthStateChanged(auth, async (u) => {
      if (!u) {
        window.location.href = "/organizer";
        return;
      }
      setUser(u);

      const snap = await getDoc(doc(db, "events", id));
      setData(snap.data());
      setLoading(false);
    });
  }, [id]);

  async function sendToApproval() {
    if (!user) return;
    await updateDoc(doc(db, "events", id), {
      status: "pending",
      updatedAt: serverTimestamp(),
    });
    alert("✅ Enviado para aprovação!");
    window.location.href = "/organizer";
  }

  if (loading) return <div className="min-h-screen bg-neutral-950 text-white p-10">Carregando…</div>;

  // proteção simples
  if (!data || data.organizerId !== user?.uid) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white p-10">
        Você não tem acesso a esse evento.
        <div className="mt-4">
          <Link className="underline" href="/organizer">Voltar</Link>
        </div>
      </div>
    );
  }

  const status = data.status ?? "draft";

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-6">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Editar evento</h1>
            <p className="mt-1 text-white/60 text-sm">Status: <b>{status}</b></p>
            {data.adminNote ? (
              <p className="mt-2 text-sm text-white/70">
                <span className="text-white/50">Nota do admin:</span> {data.adminNote}
              </p>
            ) : null}
          </div>

          <Link href="/organizer" className="text-white/70 hover:text-white underline">
            Voltar
          </Link>
        </div>

        <div className="mt-6">
          <EventForm
            uid={user.uid}
            eventIdForUpload={id}
            defaultValues={data}
            submitLabel="Salvar alterações"
            onSubmit={async (payload) => {
              await updateDoc(doc(db, "events", id), {
                ...payload,
                updatedAt: serverTimestamp(),
              });
              alert("✅ Salvo!");
            }}
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {status !== "published" ? (
            <button
              onClick={sendToApproval}
              className="rounded-2xl bg-white text-black font-semibold px-5 py-3 hover:opacity-90"
            >
              🔥 Enviar para aprovação
            </button>
          ) : null}

          <p className="text-xs text-white/50">
            Dica: quando você envia, o evento vai aparecer no painel admin como <b>pending</b>.
          </p>
        </div>
      </div>
    </div>
  );
}
