// Файл: app/dashboard/kohteet/[id]/muokkaa/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { getKohde, updateKohde } from "../../../../actions/kohde";

export default function EditKohdePage() {
  const router = useRouter();
  const pathname = usePathname();
  // ID объекта берем из URL
  const id = useMemo(() => pathname.split("/").slice(-2, -1)[0]!, [pathname]);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [customer, setCustomer] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  // Загружаем существующие данные для формы
  useEffect(() => {
    async function loadData() {
      const data = await getKohde(id);
      if (data) {
        setName(data.name);
        setAddress(data.address || "");
        setCustomer(data.customer || "");
      }
      setLoading(false);
    }
    loadData();
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      await updateKohde(id, { name, address, customer });
      // После сохранения возвращаемся на страницу деталей объекта
      router.push(`/dashboard/kohteet/${id}`);
    } catch (e: any) {
      setErr(e.message ?? "Virhe");
      setBusy(false);
    }
  }

  if (loading) {
    return <main className="mx-auto max-w-4xl p-6"><p>Ladataan...</p></main>;
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Muokkaa kohdetta</h1>
        <Link href={`/dashboard/kohteet/${id}`} className="text-blue-600 hover:underline">
          ← Takaisin
        </Link>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-white p-5 shadow">
        {/* ...поля формы такие же, как на странице создания... */}
        <div><label>Nimi *</label><input value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"/></div>
        <div><label>Osoite</label><input value={address} onChange={(e) => setAddress(e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"/></div>
        <div><label>Asiakas</label><input value={customer} onChange={(e) => setCustomer(e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"/></div>
        <div className="flex justify-end">
          <button type="submit" disabled={busy} className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white">
            {busy ? "..." : "Tallenna muutokset"}
          </button>
        </div>
        {err && <p className="text-sm text-red-600">{err}</p>}
      </form>
    </main>
  );
}