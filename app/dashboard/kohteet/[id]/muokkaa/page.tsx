// Файл: app/dashboard/kohteet/[id]/muokkaa/page.tsx
"use client";
import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { getKohde, updateKohde } from "../../../../actions/kohde";
import KohdeDetailsForm from "../../../../components/kohde/KohdeDetailsForm";
import type { Kohde } from "../../../../actions/kohde";

export default function EditKohdePage() {
  const router = useRouter();
  const pathname = usePathname();
  const id = useMemo(() => pathname.split("/").slice(-2, -1)[0]!, [pathname]);
  const [formState, setFormState] = useState<Partial<Kohde>>({});
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const data = await getKohde(id);
      if (data) setFormState(data);
      setLoading(false);
    }
    loadData();
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formState.kohteen_yksilointi?.trim()) {
      setErr("Kohteen yksilöinti on pakollinen");
      return;
    }
    setBusy(true);
    setErr("");
    try {
      await updateKohde(id, formState);
      router.push("/dashboard/kohteet");
    } catch (e: any) {
      setErr(e.message ?? "Virhe");
      setBusy(false);
    }
  }

  if (loading) return <main className="mx-auto max-w-4xl p-6"><p>Ladataan...</p></main>;

  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="mb-4 flex items-center justify-between"><h1 className="text-2xl font-bold">Muokkaa kohdetta</h1><Link href="/dashboard/kohteet" className="text-blue-600 hover:underline">← Takaisin listaan</Link></div>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-white p-5 shadow">
        <KohdeDetailsForm formState={formState} setFormState={setFormState} />
        <div className="flex justify-end border-t pt-4"><button type="submit" disabled={busy} className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white">{busy ? "Tallennetaan..." : "Tallenna muutokset"}</button></div>
        {err && <p className="text-sm text-red-600">{err}</p>}
      </form>
    </main>
  );
}