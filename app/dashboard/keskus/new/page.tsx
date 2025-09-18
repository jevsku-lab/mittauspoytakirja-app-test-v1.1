// Файл: app/dashboard/keskus/new/page.tsx (Финальная версия)
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createKeskus } from "../../../actions/keskus";

export default function NewKeskusPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const kohdeId = searchParams.get('kohdeId');

  const [name, setName] = useState("");
  const [tunnus, setTunnus] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!kohdeId) {
      setErr("Kohde ID puuttuu. Palaa takaisin ja yritä uudelleen.");
      return;
    }
    if (!name.trim()) {
      setErr("Keskuksen nimi on pakollinen");
      return;
    }
    setBusy(true);
    setErr("");

    try {
      await createKeskus({ kohde_id: kohdeId, name, tunnus });
      router.push(`/dashboard/kohteet/${kohdeId}`);
    } catch (e: any) {
      setErr(e.message ?? "Virhe");
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Luo uusi keskus</h1>
        <Link href={`/dashboard/kohteet/${kohdeId || ''}`} className="text-blue-600 hover:underline">
          ← Takaisin
        </Link>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-white p-5 shadow">
        <div>
          <label className="block text-sm font-medium text-gray-700">Keskuksen nimi *</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Esim. Pääkeskus" required className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Tunnus / Kuvaus</label>
          <input value={tunnus} onChange={(e) => setTunnus(e.target.value)} placeholder="Esim. PK" className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"/>
        </div>
        <div className="flex justify-end border-t pt-4">
          <button type="submit" disabled={busy} className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white">
            {busy ? "Tallennetaan..." : "Valmis"}
          </button>
        </div>
        {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
      </form>
    </main>
  );
}