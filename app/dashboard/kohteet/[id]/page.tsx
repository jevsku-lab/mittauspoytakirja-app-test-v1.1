// Файл: app/dashboard/kohteet/[id]/page.tsx (Полная и исправленная версия)

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createBrowserSupabase } from "../../../../lib/supabaseBrowser";
import {
  listKeskusByKohde,
  deleteKeskus,
  type Keskus,
} from "../../../actions/keskus";
import KeskusForm from "../../../components/keskus/KeskusForm";

export default function KohdeDetailsPage() {
  const supabase = createBrowserSupabase();
  const pathname = usePathname();

  const kohdeId = useMemo(() => {
    const parts = pathname.split("/").filter(Boolean);
    return parts[parts.length - 1]!;
  }, [pathname]);

  const [kohdeName, setKohdeName] = useState<string>("");
  const [keskukset, setKeskukset] = useState<Keskus[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // Загрузка данных объекта
  useEffect(() => {
    async function init() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        window.location.href = "/";
        return;
      }
      const { data, error } = await supabase
        .from("kohde")
        .select("name")
        .eq("id", kohdeId)
        .single();
      if (!error && data) setKohdeName(data.name);
    }
    init();
  }, [kohdeId, supabase]);

  // Загрузка списка щитов
  async function loadList() {
    setLoading(true);
    try {
      setErr("");
      const list = await listKeskusByKohde(kohdeId);
      setKeskukset(list);
    } catch (e: any) {
      setErr(e.message ?? "Virhe");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadList();
  }, [kohdeId]);

  // Удаление щита
  async function handleDelete(id: string) {
    if (!confirm("Poistetaanko keskus?")) return;
    await deleteKeskus(id);
    await loadList();
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="mb-4 flex items-center justify-between">
        {/* ИЗМЕНЕННЫЙ БЛОК ЗАГОЛОВКА */}
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">Kohde: {kohdeName || "..."}</h1>
          <Link
            href={`/dashboard/kohteet/${kohdeId}/muokkaa`}
            className="rounded-lg bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700 hover:bg-gray-300"
          >
            Muokkaa
          </Link>
        </div>
        <Link href="/dashboard/kohteet" className="text-blue-600 hover:underline">
          ← Takaisin listaan
        </Link>
      </div>

      <div className="mb-6">
        <KeskusForm kohdeId={kohdeId} onCreated={loadList} />
      </div>

      <div className="rounded-xl border bg-white p-4 shadow">
        <h2 className="text-lg font-semibold">Kohteen keskukset</h2>
        {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
        <div className="mt-4">
          {loading ? ( <p>Ladataan...</p> ) : keskukset.length === 0 ? ( <p>Ei keskuksia vielä.</p> ) : (
            <ul className="divide-y">
              {keskukset.map((k) => (
                <li key={k.id} className="flex items-center justify-between py-3">
                  
                  <div>
                    <div className="font-medium">{k.name}</div>
                    <div className="text-sm text-gray-500">
                      ID: {k.id.slice(0, 8)}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Link
                      href={`/dashboard/keskus/${k.id}/tarkastus`}
                      className="rounded-lg bg-green-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-green-700"
                    >
                      Tarkastus
                    </Link>
                    
                    <Link
                      href={`/dashboard/keskus/${k.id}`}
                      className="rounded-lg bg-gray-800 px-3 py-1.5 text-sm font-semibold text-white hover:bg-gray-900"
                    >
                      Avaa ryhmät
                    </Link>
                    
                    <button
                      onClick={() => handleDelete(k.id)}
                      className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-700"
                    >
                      Poista
                    </button>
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