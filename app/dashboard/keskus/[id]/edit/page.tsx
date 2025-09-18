// Файл: app/dashboard/keskus/[id]/edit/page.tsx (Финальная версия)
"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { getKeskus, updateKeskus } from "../../../../actions/keskus";

export default function EditKeskusPage() {
  const router = useRouter();
  const pathname = usePathname();
  const id = useMemo(() => pathname.split("/").slice(-2, -1)[0]!, [pathname]);

  const [name, setName] = useState("");
  const [tunnus, setTunnus] = useState("");
  const [kohdeId, setKohdeId] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const data = await getKeskus(id);
      if (data) {
        setName(data.name);
        setTunnus(data.tunnus || "");
        setKohdeId(data.kohde_id);
      }
      setLoading(false);
    }
    loadData();
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setErr("Keskuksen nimi on pakollinen");
      return;
    }
    setBusy(true);
    setErr("");
    try {
      await updateKeskus(id, { name, tunnus });
      router.push(`/dashboard/kohteet/${kohdeId}`);
    } catch (e: any) {
      setErr(e.message ?? "Virhe");
      setBusy(false);
    }
  }

  if (loading) {
    return <main className="p-6">Ladataan...</main>;
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Muokkaa keskusta</h1>
        <Link href={`/dashboard/kohteet/${kohdeId}`} className="text-blue-600 hover:underline">
          ← Takaisin
        </Link>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-white p-5 shadow">
        <div>
          <label className="block text-sm font-medium text-gray-700">Keskuksen nimi *</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Tunnus</label>
          <input value={tunnus} onChange={(e) => setTunnus(e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"/>
        </div>
        <div className="flex justify-end border-t pt-4">
          <button type="submit" disabled={busy} className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white">
            {busy ? "Tallennetaan..." : "Tallenna muutokset"}
          </button>
        </div>
        {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
      </form>
    </main>
  );
}