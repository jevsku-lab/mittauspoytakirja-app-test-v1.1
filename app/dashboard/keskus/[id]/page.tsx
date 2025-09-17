// Файл: app/dashboard/keskus/[id]/page.tsx (Версия с кнопками в заголовке)
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createBrowserSupabase } from "../../../../lib/supabaseBrowser";
import { getKeskus, updateKeskusDetails } from "../../../actions/keskus";
import { listRyhmaByKeskus, deleteRyhma, type Ryhma } from "../../../actions/ryhma";
import RyhmaForm from "../../../components/ryhma/RyhmaForm";

type VisualInspectionForm = {
  shock_protection?: "ok" | "na";
  fire_protection?: "ok" | "na";
};

export default function KeskusDetailsPage() {
  const supabase = createBrowserSupabase();
  const pathname = usePathname();
  const keskusId = useMemo(() => pathname.split("/").pop()!, [pathname]);

  const [kohdeId, setKohdeId] = useState("");
  const [keskusName, setKeskusName] = useState("");
  const [inspectionForm, setInspectionForm] = useState<VisualInspectionForm>({});
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  
  // 1. НОВЫЙ ПЕРЕКЛЮЧАТЕЛЬ ДЛЯ ФОРМЫ ПРОВЕРКИ
  const [showInspection, setShowInspection] = useState(false);

  const [ryhmat, setRyhmat] = useState<Ryhma[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadKeskusData() {
      const d = await getKeskus(keskusId);
      if (d) {
        setKohdeId(d.kohde_id);
        setKeskusName(d.name);
        if (d.details?.visual_inspection) {
          setInspectionForm(d.details.visual_inspection);
        }
      }
    }
    loadKeskusData();
  }, [keskusId]);

  async function loadRyhmaList() {
    setLoading(true);
    try {
      const list = await listRyhmaByKeskus(keskusId);
      setRyhmat(list);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRyhmaList();
  }, [keskusId]);

  async function handleSaveInspection() {
    setSaving(true);
    setMsg("");
    try {
      await updateKeskusDetails(keskusId, { visual_inspection: inspectionForm });
      setMsg("Tarkastus tallennettu!");
      // После сохранения прячем форму
      setShowInspection(false);
    } catch (e: any) {
      setMsg("Virhe: " + (e.message ?? "tuntematon"));
    } finally {
      setSaving(false);
    }
  }

  function setInspectionField(key: keyof VisualInspectionForm, value: "ok" | "na") {
    setInspectionForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleDeleteRyhma(id: string) {
    if (!confirm("Poistetaanko ryhmä?")) return;
    await deleteRyhma(id);
    await loadRyhmaList();
  }

  return (
    <main className="mx-auto max-w-4xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Keskus: {keskusName || "..."}</h1>
        <div className="flex items-center gap-4">
          {/* 2. НОВЫЕ КНОПКИ В ЗАГОЛОВКЕ */}
          <button
            onClick={() => setShowInspection(!showInspection)}
            className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
          >
            {showInspection ? "Piilota tarkastus" : "Tee tarkastus"}
          </button>
          <button
            onClick={() => alert("PDF-tulostus tulossa pian!")} // Временное действие
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Tulosta pöytäkirja
          </button>
          {kohdeId && (
            <Link href={`/dashboard/kohteet/${kohdeId}`} className="text-sm text-blue-600 hover:underline">
              ← Takaisin
            </Link>
          )}
        </div>
      </div>

      {/* 3. ФОРМА ПРОВЕРКИ ТЕПЕРЬ УСЛОВНАЯ */}
      {showInspection && (
        <div className="rounded-xl border bg-white p-5 shadow animate-fade-in">
          <h2 className="text-lg font-semibold">1. Aistinvarainen tarkastus</h2>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between border-b pb-2">
              <label>a) Sähköiskulta suojaus</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2"><input type="radio" name="shock_protection" checked={inspectionForm.shock_protection === "ok"} onChange={() => setInspectionField("shock_protection", "ok")} /> Kunnossa</label>
                <label className="flex items-center gap-2"><input type="radio" name="shock_protection" checked={inspectionForm.shock_protection === "na"} onChange={() => setInspectionField("shock_protection", "na")} /> Ei sisälly</label>
              </div>
            </div>
            <div className="flex items-center justify-between border-b pb-2">
              <label>b) Palosuojaus</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2"><input type="radio" name="fire_protection" checked={inspectionForm.fire_protection === "ok"} onChange={() => setInspectionField("fire_protection", "ok")} /> Kunnossa</label>
                <label className="flex items-center gap-2"><input type="radio" name="fire_protection" checked={inspectionForm.fire_protection === "na"} onChange={() => setInspectionField("fire_protection", "na")} /> Ei sisälly</label>
              </div>
            </div>
          </div>
          <div className="mt-4 flex justify-between items-center">
            {msg && <p className="text-sm text-gray-600">{msg}</p>}
            <button onClick={handleSaveInspection} disabled={saving} className="ml-auto rounded-lg bg-green-600 px-4 py-2 font-semibold text-white">
              {saving ? "..." : "Tallenna tarkastus"}
            </button>
          </div>
        </div>
      )}

      {/* БЛОК РАБОТЫ С ГРУППАМИ */}
      <RyhmaForm keskusId={keskusId} onCreated={loadRyhmaList} />
      <div className="rounded-xl border bg-white p-4 shadow">
        <h2 className="text-lg font-semibold">Ryhmät / Pöytäkirjat</h2>
        <div className="mt-4">
          {loading ? ( <p>Ladataan...</p> ) : ryhmat.length === 0 ? ( <p>Ei ryhmiä vielä.</p> ) : (
            <ul className="divide-y">
              {ryhmat.map((p) => (
                <li key={p.id} className="flex items-center justify-between py-3">
                  <div>
                    <div className="font-medium">{p.data?.group_name || `Ryhmä #${p.id.slice(0, 8)}`}</div>
                    <div className="text-sm text-gray-500">{p.data?.date || "-"} · {p.data?.created_by || "-"}</div>
                  </div>
                  <div className="flex gap-3">
                    <Link href={`/dashboard/ryhma/${p.id}`} className="rounded-lg bg-gray-800 px-3 py-1.5 text-sm font-semibold text-white">Avaa</Link>
                    <button onClick={() => handleDeleteRyhma(p.id)} className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-semibold text-white">Poista</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}