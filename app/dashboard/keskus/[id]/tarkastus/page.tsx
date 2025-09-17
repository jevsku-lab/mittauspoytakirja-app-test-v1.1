// Файл: app/dashboard/keskus/[id]/tarkastus/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getKeskus, updateKeskusDetails } from "../../../../actions/keskus";

// Компонент для "аккордеона"
function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="rounded-lg border bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between bg-gray-50 p-4 text-left font-semibold"
      >
        {title}
        <span>{isOpen ? '▲' : '▼'}</span>
      </button>
      {isOpen && <div className="p-4">{children}</div>}
    </div>
  );
}

// Тип для данных формы
type TarkastusForm = {
  // Раздел 2. Suojajohtimien jatkuvuus
  continuity_all_devices?: boolean;
  continuity_max_resistance?: string;
  // Раздел 3. Eristysresistanssi
  insulation_resistance_text?: string;
  insulation_kohde_ryhma?: string;
  insulation_re_mo?: string;
  // ... добавьте другие поля по мере необходимости
};

export default function KeskusTarkastusPage() {
  const pathname = usePathname();
  const router = useRouter();
  const id = useMemo(() => pathname.split("/").slice(-2, -1)[0]!, [pathname]);

  const [keskusName, setKeskusName] = useState("");
  const [form, setForm] = useState<TarkastusForm>({});
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    async function loadData() {
      const d = await getKeskus(id);
      if (d) {
        setKeskusName(d.name);
        if (d.details?.tarkastus) {
          setForm(d.details.tarkastus);
        }
      }
    }
    loadData();
  }, [id]);

  async function handleSave() {
    setSaving(true);
    setMsg("");
    try {
      await updateKeskusDetails(id, { tarkastus: form });
      setMsg("Tarkastus tallennettu!");
    } catch (e: any) {
      setMsg("Virhe: " + (e.message ?? "tuntematon"));
    } finally {
      setSaving(false);
    }
  }

  function setField<K extends keyof TarkastusForm>(key: K, value: TarkastusForm[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <main className="mx-auto max-w-4xl p-6 bg-gray-100">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Keskuksen tarkastus: {keskusName}</h1>
        <button onClick={handleSave} disabled={saving} className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white">
          {saving ? "..." : "Tallenna"}
        </button>
      </div>
      {msg && <p className="mb-4 text-sm">{msg}</p>}

      <div className="space-y-4">
        {/* Раздел 2 */}
        <Accordion title="2. Suojajohtimien jatkuvuus (Непрерывность защитных проводников)">
          <div className="space-y-4">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={!!form.continuity_all_devices} onChange={(e) => setField("continuity_all_devices", e.target.checked)} />
              Todettu kaikista laitteista ja pistorasioista
            </label>
            <div>
              <label className="block text-sm font-medium">Suurin resistanssi (Ω):</label>
              <input value={form.continuity_max_resistance ?? ""} onChange={(e) => setField("continuity_max_resistance", e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"/>
            </div>
          </div>
        </Accordion>

        {/* Раздел 3 */}
        <Accordion title="3. Eristysresistanssi (Сопротивление изоляции)">
          <div className="space-y-4">
             <div>
              <label className="block text-sm font-medium">Eristysresistanssi (Kirjoita teksti...)</label>
              <input value={form.insulation_resistance_text ?? ""} onChange={(e) => setField("insulation_resistance_text", e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"/>
            </div>
            <div>
              <label className="block text-sm font-medium">Kohde / ryhmä nro</label>
              <input value={form.insulation_kohde_ryhma ?? ""} onChange={(e) => setField("insulation_kohde_ryhma", e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"/>
            </div>
            <div>
              <label className="block text-sm font-medium">Re/MΩ</label>
              <input value={form.insulation_re_mo ?? ""} onChange={(e) => setField("insulation_re_mo", e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"/>
            </div>
          </div>
        </Accordion>

        {/* Добавляйте сюда другие разделы по аналогии */}
      </div>
    </main>
  );
}
