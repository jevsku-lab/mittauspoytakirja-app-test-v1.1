// Файл: app/dashboard/ryhma/[id]/page.tsx

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
// 1. ИМПОРТИРУЕМ useRouter
import { usePathname, useRouter } from "next/navigation";
import { getRyhma, updateRyhma, type Ryhma } from "../../../actions/ryhma";

type FormState = {
  group_name: string;
  sulake?: string;
  nimi_kuvaus?: string;
  tyyppi_a?: string;
  re_mo?: string;
  utest_v?: string;
  vvsk_tyyppi?: string;
  in_a?: string;
  ind_ma?: string;
  t_ms?: string;
  mitattu_ind_ma?: string;
};

export default function RyhmaEditPage() {
  const pathname = usePathname();
  // 2. ИНИЦИАЛИЗИРУЕМ РОУТЕР
  const router = useRouter();
  const id = useMemo(() => pathname.split("/").pop()!, [pathname]);

  const [doc, setDoc] = useState<Ryhma | null>(null);
  const [form, setForm] = useState<FormState>({ group_name: "" });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [showVvsk, setShowVvsk] = useState(false);

  useEffect(() => {
    async function loadData() {
      const d = await getRyhma(id);
      setDoc(d);
      if (d?.data) {
        setForm(d.data);
        // Проверяем, есть ли в сохраненных данных хоть одно поле УЗО,
        // и если да - сразу показываем секцию.
        if (d.data.vvsk_tyyppi || d.data.ind_ma || d.data.t_ms) {
          setShowVvsk(true);
        }
      }
    }
    loadData();
  }, [id]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault(); // Предотвращаем стандартную отправку формы
    setSaving(true);
    setMsg("");
    try {
      await updateRyhma(id, form);
      // При УСПЕШНОМ сохранении - переходим на страницу щита
      if (doc?.keskus_id) {
        router.push(`/dashboard/keskus/${doc.keskus_id}`);
      }
    } catch (e: any) {
      setMsg("Virhe: " + (e.message ?? "tuntematon"));
      setSaving(false); // Снимаем блокировку кнопки только в случае ошибки
    }
    // setSaving(false) здесь не нужен, так как мы уходим со страницы
  }

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          Ryhmän tiedot: {form.group_name || `#${id.slice(0, 8)}`}
        </h1>
        {doc && (
          <Link
            href={`/dashboard/keskus/${doc.keskus_id}`}
            className="text-blue-600 hover:underline"
          >
            ← Takaisin keskukseen
          </Link>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6 rounded-xl border bg-white p-5 shadow">
        {/* ... блок с основными данными группы ... */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700">Ryhmän nimi / numero</label>
            <input value={form.group_name} onChange={(e) => set("group_name", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"/>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Nimi / kuvaus</label>
            <input value={form.nimi_kuvaus ?? ""} onChange={(e) => set("nimi_kuvaus", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"/>
          </div>
        </div>
        
        {/* Блок с результатами измерений */}
        <div>
          <h2 className="mb-2 text-lg font-semibold">Mittaustulokset</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {/* ... старые поля ... */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Sulake (A)</label>
              <input value={form.sulake ?? ""} onChange={(e) => set("sulake", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">PE-jatkuvuus (R, Ω)</label>
              <input value={form.re_mo ?? ""} onChange={(e) => set("re_mo", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"/>
            </div>
          </div>
          
          {/* 3. НОВЫЙ БЛОК ДЛЯ УЗО (VVSK) */}
          <div className="col-span-full mt-4 border-t pt-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">Vikavirtasuoja (VVSK)</h3>
              <button
                type="button" // Важно: type="button", чтобы не отправлять форму
                onClick={() => setShowVvsk(!showVvsk)}
                className="text-sm font-medium text-blue-600 hover:text-blue-800"
              >
                {showVvsk ? "Piilota tiedot" : "Lisää VVSK-tiedot"}
              </button>
            </div>

            {/* 4. ПОЛЯ ПОЯВЛЯЮТСЯ ПО УСЛОВИЮ */}
            {showVvsk && (
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">VVSK Tyyppi</label>
                  <input value={form.vvsk_tyyppi ?? ""} onChange={(e) => set("vvsk_tyyppi", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">IΔn (mA)</label>
                  <input value={form.ind_ma ?? ""} onChange={(e) => set("ind_ma", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Aika t (ms)</label>
                  <input value={form.t_ms ?? ""} onChange={(e) => set("t_ms", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Mitattu IΔn (mA)</label>
                  <input value={form.mitattu_ind_ma ?? ""} onChange={(e) => set("mitattu_ind_ma", e.target.value)} className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"/>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ... кнопка сохранения ... */}
        <div className="flex items-center justify-between">
          {msg && <p className="text-sm text-gray-600">{msg}</p>}
          <button type="submit" disabled={saving} className="ml-auto rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
            {saving ? "Tallennetaan..." : "Tallenna"}
          </button>
        </div>
      </form>
    </main>
  );
}