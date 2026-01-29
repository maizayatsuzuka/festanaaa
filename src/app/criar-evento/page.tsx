"use client";

import React, { useEffect, useState } from "react";
import { auth, db, googleProvider } from "@/lib/firebase";
import { signInWithPopup, onAuthStateChanged, signOut } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import CreateEventForm from "./CreateEventForm";

export default function CreateEventoPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setLoading(false);

      // ✅ auto-cadastro do organizador (self-service)
      if (u) {
        await setDoc(
          doc(db, "organizers", u.uid),
          {
            uid: u.uid,
            email: u.email ?? null,
            name: u.displayName ?? null,
            photoURL: u.photoURL ?? null,
            status: "approved", // você pediu “mais flexível”: deixa aprovado automático
            updatedAt: serverTimestamp(),
            createdAt: serverTimestamp(),
          },
          { merge: true }
        );
      }
    });
  }, []);

  async function handleLogin() {
    await signInWithPopup(auth, googleProvider);
  }

  if (loading) return <div style={{ padding: 24, color: "#fff" }}>Carregando...</div>;

  return (
    <div style={{ minHeight: "100vh", background: "#0B0B10", color: "#fff" }}>
      <div style={{ maxWidth: 980, margin: "0 auto", padding: 24 }}>
        <h1 style={{ fontSize: 36, margin: 0 }}>Criar evento</h1>
        <p style={{ opacity: 0.8, marginTop: 8 }}>
          Envie seu evento para aprovação. Depois do “OK” ele aparece no FESTANAAA 💅
        </p>

        {!user ? (
          <button
            onClick={handleLogin}
            style={{
              marginTop: 18,
              padding: "12px 16px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(255,255,255,0.06)",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Entrar com Google
          </button>
        ) : (
          <div style={{ marginTop: 18, display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ opacity: 0.85 }}>
              Logado como <b>{user.email}</b>
            </div>
            <button
              onClick={() => signOut(auth)}
              style={{
                padding: "10px 14px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "transparent",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Sair
            </button>
          </div>
        )}

        {user && (
          <div style={{ marginTop: 22 }}>
            <CreateEventForm user={user} />
          </div>
        )}
      </div>
    </div>
  );
}
