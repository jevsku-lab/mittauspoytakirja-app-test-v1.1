// Файл: app/dashboard/kohteet/new/page.tsx (Исправленная версия)
"use client";

import { useState } from "react";
// 1. ДОБАВЛЕН ИМПОРТ useRouter
import { useRouter } from "next/navigation";
// 2. ДОБАВЛЕН ИМПОРТ Link
import Link from "next/link";
import { createKohde } from "../../../actions/kohde";

export default function NewKohdePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [customer, setCustomer] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setErr("Nimi on pakollinen");
      return;
    }
    setBusy(true);
    setErr("");

    try {
      await createKohde({ name, address, customer });
      router.push("/dashboard/kohteet");
    } catch (e: any) {
      setErr(e.message ?? "Virhe");
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Luo uusi kohde</h1>
        <Link href="/dashboard/kohteet" className="text-blue-600 hover:underline">
          ← Takaisin listaan
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border bg-white p-5 shadow"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700">Nimi *</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Kohteen nimi"
            required
            className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Osoite</label>
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Katu 1, Kaupunki"
            className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Asiakas</label>
          <input
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
            placeholder="Yritys / Henkilö"
            className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"
          />
        </div>
        <div className="flex items-center justify-end">
          <button
            type="submit"
            disabled={busy}
            className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {busy ? "Tallennetaan..." : "Tallenna kohde"}
          </button>
        </div>
        {err && <p className="text-sm text-red-600">{err}</p>}
      </form>
    </main>
  );
}