"use client";

import React, { useMemo, useState } from "react";
import { uploadEventCover } from "@/lib/uploadCover";
import { categories } from "@/lib/categories";
import { useLang } from "@/components/LanguageProvider";


type EventPayload = {
    name: string;
    city: string;
    venue: string;
    startAt: string;     // ISO string (local)
    priceText: string;
    ticketUrl: string;
    description: string;
    coverUrl?: string;
    coverPath?: string;
};

type Props = {
    uid: string;
    defaultValues?: Partial<EventPayload>;
    submitLabel: string;
    onSubmit: (payload: EventPayload) => Promise<void>;
    eventIdForUpload?: string; // quando criar, você passa o docId; quando editar, passa id
};

const input =
    "mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-white/25";
const label = "text-sm text-white/70";

export default function EventForm({
    uid,
    defaultValues,
    submitLabel,
    onSubmit,
    eventIdForUpload,
}: Props) {
    const [name, setName] = useState(defaultValues?.name ?? "");
    const [city, setCity] = useState(defaultValues?.city ?? "Tokyo");
    const [venue, setVenue] = useState(defaultValues?.venue ?? "");
    const [startLocal, setStartLocal] = useState(defaultValues?.startAt ? defaultValues.startAt.slice(0, 16) : "");
    const [priceText, setPriceText] = useState(defaultValues?.priceText ?? "");
    const [ticketUrl, setTicketUrl] = useState(defaultValues?.ticketUrl ?? "");
    const [description, setDescription] = useState(defaultValues?.description ?? "");
    const [coverUrl, setCoverUrl] = useState(defaultValues?.coverUrl ?? "");
    const [coverPath, setCoverPath] = useState(defaultValues?.coverPath ?? "");
    const [category, setCategory] = useState(defaultValues?.category ?? "party");

    const [file, setFile] = useState<File | null>(null);
    const [busy, setBusy] = useState(false);
    const [uploadPct, setUploadPct] = useState(0);
    const [msg, setMsg] = useState("");
    const { lang } = useLang();

    const preview = useMemo(() => {
        if (file) return URL.createObjectURL(file);
        return coverUrl || "";
    }, [file, coverUrl]);

    async function handleSubmit() {
        setMsg("");

        if (!name.trim()) return setMsg("Coloca um título 🙂");
        if (!venue.trim()) return setMsg("Coloca o local 🙂");
        if (!startLocal) return setMsg("Escolhe data/hora 🙂");
        if (!description.trim()) return setMsg("Coloca uma descrição 🙂");

        setBusy(true);
        try {
            let finalCoverUrl = coverUrl;
            let finalCoverPath = coverPath;

            // se escolheu novo arquivo, faz upload
            if (file) {
                if (!eventIdForUpload) {
                    throw new Error("eventIdForUpload não foi passado (precisa do id do evento para upload).");
                }
                const up = await uploadEventCover({
                    uid,
                    eventId: eventIdForUpload,
                    file,
                    onProgress: setUploadPct,
                });
                finalCoverUrl = up.downloadUrl;
                finalCoverPath = up.path;
            }

            await onSubmit({
                name: name.trim(),
                city: city.trim(),
                venue: venue.trim(),
                startAt: new Date(startLocal).toISOString(),
                priceText: priceText.trim(),
                ticketUrl: ticketUrl.trim(),
                description: description.trim(),
                category,                // 👈 NOVO
                coverUrl: finalCoverUrl || "",
                coverPath: finalCoverPath || "",
            });


            setMsg("✅ Salvo!");
        } catch (e: any) {
            console.error(e);
            setMsg(e?.message ?? "Erro");
        } finally {
            setBusy(false);
            setUploadPct(0);
        }
    }

    return (
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl">
            <h2 className="text-xl font-semibold">Evento</h2>
            <p className="mt-1 text-sm text-white/70">Dark elegante, do jeitinho FESTANAAA 🖤</p>

            {/* Preview */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                <div className="relative h-52 w-full">
                    {preview ? (
                        <>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={preview} alt="preview" className="h-52 w-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                        </>
                    ) : (
                        <div className="h-52 w-full flex items-center justify-center text-white/50">
                            Sem imagem ainda
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                    <label className={label}>Título</label>
                    <input className={input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Pagode em Tokyo" />
                </div>

                <div>
                    <label className={label}>Cidade</label>
                    <input className={input} value={city} onChange={(e) => setCity(e.target.value)} placeholder="Tokyo" />
                </div>

                <div>
                    <label className={label}>Venue / Local</label>
                    <input className={input} value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="Shibuya Club" />
                </div>

                <div>
                    <label className={label}>
                        {lang === "jp" ? "カテゴリー" : "Categoria"}
                    </label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className={input}
                    >
                        {categories.map((c) => (
                            <option key={c.key} value={c.key}>
                                {lang === "jp" ? c.jp : c.pt}
                            </option>
                        ))}
                    </select>
                </div>


                <div>
                    <label className={label}>Data/Hora</label>
                    <input className={input} type="datetime-local" value={startLocal} onChange={(e) => setStartLocal(e.target.value)} />
                </div>

                <div>
                    <label className={label}>Preço (texto)</label>
                    <input className={input} value={priceText} onChange={(e) => setPriceText(e.target.value)} placeholder="¥3000 + 1 drink" />
                </div>

                <div className="md:col-span-2">
                    <label className={label}>Link de ingresso (opcional)</label>
                    <input className={input} value={ticketUrl} onChange={(e) => setTicketUrl(e.target.value)} placeholder="https://..." />
                </div>

                <div className="md:col-span-2">
                    <label className={label}>Descrição</label>
                    <textarea
                        className={input}
                        rows={5}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Detalhes do evento, atrações, horários…"
                    />
                </div>

                <div className="md:col-span-2">
                    <label className={label}>Capa (upload)</label>
                    <input
                        className="mt-2 block w-full text-sm text-white/80"
                        type="file"
                        accept="image/*"
                        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                    />
                    {busy && uploadPct > 0 ? (
                        <p className="mt-2 text-xs text-white/60">Upload: {uploadPct}%</p>
                    ) : null}
                </div>
            </div>

            <button
                disabled={busy}
                onClick={handleSubmit}
                className="mt-5 w-full rounded-2xl bg-white text-black font-semibold py-3 hover:opacity-90 disabled:opacity-60"
            >
                {busy ? "Salvando..." : submitLabel}
            </button>

            {msg ? <p className="mt-3 text-sm text-white/70">{msg}</p> : null}
        </div>
    );
}
