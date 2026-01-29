"use client";

import React, { useMemo, useState } from "react";
import { db } from "@/lib/firebase";
import {
  addDoc,
  collection,
  serverTimestamp,
  doc,
  updateDoc,
} from "firebase/firestore";
import { uploadEventImages } from "@/lib/uploadEventImages";

type Props = { user: any };

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 12px",
  borderRadius: 12,
  border: "1px solid rgba(255,255,255,0.10)",
  background: "rgba(255,255,255,0.06)",
  color: "#fff",
  outline: "none",
};

const labelStyle: React.CSSProperties = {
  fontSize: 12,
  opacity: 0.8,
  marginBottom: 8,
};

export default function CreateEventForm({ user }: Props) {
  const [name, setName] = useState("");
  const [city, setCity] = useState("Tokyo");
  const [venue, setVenue] = useState("");
  const [startDate, setStartDate] = useState(""); // yyyy-mm-dd
  const [startTime, setStartTime] = useState(""); // HH:mm
  const [priceText, setPriceText] = useState("");
  const [description, setDescription] = useState("");
  const [ticketUrl, setTicketUrl] = useState("");

  // ✅ novas imagens (carrossel)
  const [files, setFiles] = useState<File[]>([]);
  const maxImages = 5;

  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<number>(0);
  const [message, setMessage] = useState<string>("");

  function onPickFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const incoming = Array.from(e.target.files || []);
    if (!incoming.length) return;

    // só adiciona no state (SEM upload aqui)
    setFiles((prev) => [...prev, ...incoming].slice(0, maxImages));

    // reset pra permitir selecionar o mesmo arquivo de novo
    e.target.value = "";
  }

  function removeFile(i: number) {
    setFiles((prev) => prev.filter((_, idx) => idx !== i));
  }

  const startAt = useMemo(() => {
    if (!startDate || !startTime) return null;
    const dt = new Date(`${startDate}T${startTime}:00`);
    return isNaN(dt.getTime()) ? null : dt;
  }, [startDate, startTime]);

  async function submit() {
    setMessage("");

    if (!name.trim()) return setMessage("❗ Coloca um título.");
    if (!city.trim()) return setMessage("❗ Coloca a cidade.");
    if (!venue.trim()) return setMessage("❗ Coloca o local/venue.");
    if (!startAt) return setMessage("❗ Data/hora inválida.");
    if (!description.trim()) return setMessage("❗ Coloca uma descrição.");

    // ✅ agora exigimos pelo menos 1 imagem no carrossel
    if (files.length === 0) {
      return setMessage("❗ Selecione pelo menos 1 imagem (até 5) para o carrossel.");
    }

    setBusy(true);
    setProgress(0);

    try {
      // 1) cria doc primeiro (pra ter ID)
      const docRef = await addDoc(collection(db, "events"), {
        name: name.trim(),
        city: city.trim(),
        venue: venue.trim(),
        startAt,
        priceText: priceText.trim() || null,
        description: description.trim(),
        ticketUrl: ticketUrl.trim() || null,

        organizerId: user.uid,
        organizerEmail: user.email ?? null,

        status: "pending",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      // 2) upload das imagens do carrossel (até 5)
      // (dá pra mostrar progresso simples aqui: 10%..90%)
      setProgress(10);
      const imageUrls = await uploadEventImages(docRef.id, files);
      setProgress(90);

      // 3) salva URLs no evento
      await updateDoc(doc(db, "events", docRef.id), {
        imageUrls,
        // opcional: manter compatibilidade com telas antigas
        coverUrl: imageUrls[0] ?? null,
        updatedAt: serverTimestamp(),
      });

      setProgress(100);

      setMessage("✅ Evento enviado! Agora ele fica pendente até aprovação.");
      setName("");
      setVenue("");
      setStartDate("");
      setStartTime("");
      setPriceText("");
      setDescription("");
      setTicketUrl("");
      setFiles([]);
      setTimeout(() => setProgress(0), 600);
    } catch (e: any) {
      console.error(e);
      setMessage(`❌ Erro: ${e?.message ?? "falhou"}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      style={{
        borderRadius: 18,
        border: "1px solid rgba(255,255,255,0.10)",
        background:
          "linear-gradient(135deg, rgba(255,0,128,0.12), rgba(0,200,255,0.10))",
        padding: 18,
      }}
    >
      <div
        style={{
          borderRadius: 16,
          border: "1px solid rgba(255,255,255,0.10)",
          background: "rgba(0,0,0,0.35)",
          padding: 16,
        }}
      >
        <h2 style={{ margin: 0, fontSize: 18, opacity: 0.95 }}>
          Formulário do evento
        </h2>
        <p style={{ marginTop: 8, opacity: 0.75 }}>
          Seu evento será revisado antes de aparecer no feed público.
        </p>

        <div style={{ display: "grid", gap: 14, gridTemplateColumns: "1fr 1fr", marginTop: 14 }}>
          <div style={{ gridColumn: "1 / -1" }}>
            <div style={labelStyle}>Título</div>
            <input
              style={inputStyle}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Pagode em Tokyo"
            />
          </div>

          <div>
            <div style={labelStyle}>Cidade</div>
            <input
              style={inputStyle}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Tokyo"
            />
          </div>

          <div>
            <div style={labelStyle}>Venue / Local</div>
            <input
              style={inputStyle}
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              placeholder="Ex: Shibuya Club"
            />
          </div>

          <div>
            <div style={labelStyle}>Data</div>
            <input
              style={inputStyle}
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div>
            <div style={labelStyle}>Hora</div>
            <input
              style={inputStyle}
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>

          <div style={{ gridColumn: "1 / -1" }}>
            <div style={labelStyle}>Preço (texto)</div>
            <input
              style={inputStyle}
              value={priceText}
              onChange={(e) => setPriceText(e.target.value)}
              placeholder="Ex: ¥3000 + 1 drink"
            />
          </div>

          <div style={{ gridColumn: "1 / -1" }}>
            <div style={labelStyle}>Link de ingresso (opcional)</div>
            <input
              style={inputStyle}
              value={ticketUrl}
              onChange={(e) => setTicketUrl(e.target.value)}
              placeholder="https://..."
            />
          </div>

          <div style={{ gridColumn: "1 / -1" }}>
            <div style={labelStyle}>Descrição</div>
            <textarea
              style={{ ...inputStyle, minHeight: 120, resize: "vertical" }}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detalhes do evento, line-up, horários, regras..."
            />
          </div>

          {/* ✅ CARROSSEL (até 5 imagens) */}
          <div style={{ gridColumn: "1 / -1" }}>
            <div style={labelStyle}>Imagens do evento (até 5)</div>

            <input
              style={{ color: "#fff" }}
              type="file"
              accept="image/*"
              multiple
              onChange={onPickFiles}
            />

            <div className="mt-3 grid grid-cols-3 gap-2">
              {files.map((f, i) => (
                <div
                  key={f.name + i}
                  className="relative overflow-hidden rounded-xl border border-white/10"
                >
                  {/* preview */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={URL.createObjectURL(f)}
                    alt={`preview-${i}`}
                    className="h-24 w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeFile(i)}
                    className="absolute right-1 top-1 rounded-lg bg-black/60 px-2 py-1 text-xs text-white"
                  >
                    remover
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-2 text-xs text-white/60">
              {files.length}/{maxImages} selecionadas
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 16 }}>
          <button
            disabled={busy}
            onClick={submit}
            style={{
              padding: "12px 16px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(255,255,255,0.08)",
              color: "#fff",
              cursor: busy ? "not-allowed" : "pointer",
              fontWeight: 600,
            }}
          >
            🔥 Enviar para aprovação
          </button>

          {busy && <div style={{ opacity: 0.85, fontSize: 12 }}>Upload: {progress}%</div>}
        </div>

        {message && <div style={{ marginTop: 12, opacity: 0.9 }}>{message}</div>}
      </div>
    </div>
  );
}
