// Файл: app/dashboard/kohteet/new/page.tsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createKohde } from "../../../actions/kohde";
import KohdeDetailsForm from "../../../components/kohde/KohdeDetailsForm";
import type { Kohde } from "../../../actions/kohde";

export default function NewKohdePage() {
  const router = useRouter();
  const [formState, setFormState] = useState<Partial<Kohde>>({});
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formState.kohteen_yksilointi?.trim()) {
      setErr("Kohteen yksilöinti on pakollinen");
      return;
    }
    setBusy(true);
    setErr("");
    try {
      await createKohde(formState);
      router.push("/dashboard/kohteet");
    } catch (e: any) {
      setErr(e.message ?? "Virhe");
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="mb-4 flex items-center justify-between"><h1 className="text-2xl font-bold">Luo uusi kohde</h1><Link href="/dashboard/kohteet" className="text-blue-600 hover:underline">← Takaisin listaan</Link></div>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-white p-5 shadow">
        <KohdeDetailsForm formState={formState} setFormState={setFormState} />
        <div className="flex items-center justify-end border-t pt-4"><button type="submit" disabled={busy} className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">{busy ? "Tallennetaan..." : "Tallenna kohde"}</button></div>
        {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
      </form>
    </main>
  );
}