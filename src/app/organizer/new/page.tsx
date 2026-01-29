"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { addDoc, collection, doc, getDoc, serverTimestamp, updateDoc } from "firebase/firestore";
import EventForm from "@/components/EventForm";

export default function NewEventPage() {
  const [user, setUser] = useState<any>(null);
  const [orgStatus, setOrgStatus] = useState<string>("pending");
  const [eventId, setEventId] = useState<string>(""); // vamos criar o doc primeiro

  useEffect(() => {
    return onAuthStateChanged(auth, async (u) => {
      if (!u) {
        window.location.href = "/organizer";
        return;
      }
      setUser(u);

      const orgSnap = await getDoc(doc(db, "organizers", u.uid));
      setOrgStatus((orgSnap.data() as any)?.status ?? "pending");

      // cria doc vazio draft para ter ID e permitir upload no path
      const created = await addDoc(collection(db, "events"), {
        name: "",
        city: "Tokyo",
        venue: "",
        startAt: "",
        priceText: "",
        ticketUrl: "",
        description: "",
        coverUrl: "",
        coverPath: "",

        status: "draft",
        organizerId: u.uid,
        organizerName: u.displayName ?? "",
        organizerEmail: u.email ?? "",

        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setEventId(created.id);
    });
  }, []);

  if (!user) return <div className="min-h-screen bg-neutral-950 text-white p-10">Carregando…</div>;

  if (orgStatus !== "approved") {
    return (
      <div className="min-h-screen bg-neutral-950 text-white p-10">
        <p className="text-white/70">
          Seu organizer está <b>{orgStatus}</b>. Um admin precisa aprovar antes de criar eventos.
        </p>
        <Link className="mt-4 inline-block text-white underline" href="/organizer">
          Voltar
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-6">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold tracking-tight">Novo evento</h1>
          <Link href="/organizer" className="text-white/70 hover:text-white underline">
            Voltar
          </Link>
        </div>

        <div className="mt-6">
          <EventForm
            uid={user.uid}
            eventIdForUpload={eventId}
            submitLabel="Salvar rascunho"
            onSubmit={async (payload) => {
              await updateDoc(doc(db, "events", eventId), {
                ...payload,
                status: "draft",
                updatedAt: serverTimestamp(),
              });
              window.location.href = `/organizer/edit/${eventId}`;
            }}
          />
        </div>
      </div>
    </div>
  );
}
