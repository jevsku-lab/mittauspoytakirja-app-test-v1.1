// Файл: app/dashboard/kohteet/[id]/page.tsx (Версия с модальным окном)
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
// 1. Импортируем наш новый компонент
import ConfirmDeleteModal from "../../../components/ui/ConfirmDeleteModal";

export default function KohdeDetailsPage() {
  const supabase = createBrowserSupabase();
  const pathname = usePathname();
  const kohdeId = useMemo(() => pathname.split("/").pop()!, [pathname]);

  const [kohdeName, setKohdeName] = useState<string>("");
  const [keskukset, setKeskukset] = useState<Keskus[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // 2. Новые состояния для управления модальным окном
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingKeskusId, setDeletingKeskusId] = useState<string | null>(null);

  useEffect(() => {
    async function init() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { window.location.href = "/"; return; }
      const { data, error } = await supabase.from("kohde").select("kohteen_yksilointi").eq("id", kohdeId).single();
      if (!error && data) setKohdeName(data.kohteen_yksilointi || "");
    }
    init();
  }, [kohdeId, supabase]);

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
  useEffect(() => { loadList(); }, [kohdeId]);

  // 3. Измененная логика удаления
  // Эта функция теперь просто открывает окно
  function handleDeleteClick(id: string) {
    setDeletingKeskusId(id);
    setIsModalOpen(true);
  }

  // Эта функция вызывается при подтверждении в модальном окне
  async function confirmDelete() {
    if (!deletingKeskusId) return;

    await deleteKeskus(deletingKeskusId);
    await loadList();
    
    setIsModalOpen(false);
    setDeletingKeskusId(null);
  }

  return (
    <>
    <main className="mx-auto max-w-4xl p-4 md:p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Kohde: {kohdeName || "..."}</h1>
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
                <li key={k.id} className="flex flex-col items-start gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-grow">
                    <div className="font-medium text-lg">{k.name}</div>
                    <div className="text-sm text-gray-500 mt-1">
                      Tunnus: {k.tunnus || "-"}
                    </div>
                    <div className="mt-2">
                      <Link href={`/dashboard/keskus/${k.id}/edit`} className="text-sm text-blue-600 hover:underline">
                        Muokkaa
                      </Link>
                    </div>
                  </div>
                  <div className="grid w-full grid-cols-2 gap-2 sm:w-auto sm:flex sm:flex-wrap sm:justify-end">
                    <button disabled className="rounded-lg bg-blue-500 px-3 py-1.5 text-center text-sm font-semibold text-white opacity-50 cursor-not-allowed">
                      Tulosta
                    </button>
                    <Link href={`/dashboard/keskus/${k.id}/tarkastus`} className="rounded-lg bg-green-600 px-3 py-1.5 text-center text-sm font-semibold text-white hover:bg-green-700">
                      Täytä pöytäkirja
                    </Link>
                    <Link href={`/dashboard/keskus/${k.id}`} className="rounded-lg bg-gray-800 px-3 py-1.5 text-center text-sm font-semibold text-white hover:bg-gray-900">
                      Lisää ryhmät
                    </Link>
                      {/* 4. Кнопка теперь вызывает handleDeleteClick */}
                      <button onClick={() => handleDeleteClick(k.id)} className="rounded-lg bg-red-600 px-3 py-1.5 text-center text-sm font-semibold text-white hover:bg-red-700">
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

      {/* 5. Наше модальное окно, которое ждет своего часа */}
      <ConfirmDeleteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={confirmDelete}
        title="Poista keskus"
        message="Haluatko varmasti poistaa tämän keskuksen? Tämä poistaa pysyvästi kaikki siihen liittyvät ryhmät ja mittaustulokset."
      />
    </>
  );
}