// Файл: app/dashboard/kohteet/page.tsx (Версия с модальным окном)
"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { listKohde, deleteKohde, type Kohde } from "../../actions/kohde";
import { createBrowserSupabase } from "../../../lib/supabaseBrowser";
// 1. Импортируем наш компонент модального окна
import ConfirmDeleteModal from "../../components/ui/ConfirmDeleteModal";

export default function KohteetPage() {
  const [allItems, setAllItems] = useState<Kohde[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const supabase = createBrowserSupabase();
  
  // 2. Новые состояния для управления модальным окном
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingKohdeId, setDeletingKohdeId] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) window.location.href = "/";
    });
  }, [supabase]);

  async function load() {
    setLoading(true);
    try {
      const data = await listKohde();
      setAllItems(data);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => { load(); }, []);

  const filteredItems = useMemo(() => {
    if (!searchTerm) return allItems;
    const lowercasedTerm = searchTerm.toLowerCase();
    return allItems.filter(item => 
      item.kohteen_yksilointi?.toLowerCase().includes(lowercasedTerm) ||
      item.katuosoite?.toLowerCase().includes(lowercasedTerm) ||
      item.tilaava_yritys_nimi?.toLowerCase().includes(lowercasedTerm)
    );
  }, [searchTerm, allItems]);

  // 3. Измененная логика удаления
  // Эта функция теперь просто открывает окно
  function handleDeleteClick(id: string) {
    setDeletingKohdeId(id);
    setIsModalOpen(true);
  }

  // Эта функция вызывается при подтверждении в модальном окне
  async function confirmDelete() {
    if (!deletingKohdeId) return;
    await deleteKohde(deletingKohdeId);
    await load();
    setIsModalOpen(false);
    setDeletingKohdeId(null);
  }

  return (
    <>
      <main className="mx-auto max-w-4xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Kohteet</h1>
          <Link href="/dashboard/kohteet/new" className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">Luo uusi kohde</Link>
        </div>
        <div className="mb-6">
          <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Hae nimellä, osoitteella tai asiakkaalla..." className="block w-full rounded-lg border-gray-300 px-4 py-3 shadow-sm"/>
        </div>
        <div className="rounded-xl border bg-white p-4 shadow">
          {loading ? <p>Ladataan...</p> : filteredItems.length === 0 ? (
            <p>{searchTerm ? "Hakutuloksia ei löytynyt." : "Ei kohteita vielä."}</p>
          ) : (
            <ul className="divide-y">
              {filteredItems.map((k) => (
                <li key={k.id} className="flex items-center justify-between py-3">
                  <div>
                    <div className="font-medium">{k.kohteen_yksilointi || "Nimetön kohde"}</div>
                    <div className="text-sm text-gray-500">{k.katuosoite || "-"} · {k.tilaava_yritys_nimi || "-"}</div>
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <Link href={`/dashboard/kohteet/${k.id}/muokkaa`} className="rounded-lg bg-gray-200 px-3 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-300">Muokkaa</Link>
                    <Link href={`/dashboard/kohteet/${k.id}`} className="rounded-lg bg-gray-800 px-3 py-1.5 text-sm font-semibold text-white">Avaa</Link>
                    {/* 4. Кнопка теперь вызывает handleDeleteClick */}
                    <button onClick={() => handleDeleteClick(k.id)} className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-semibold text-white">Poista</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>

      {/* 5. Наше модальное окно с новым текстом */}
      <ConfirmDeleteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={confirmDelete}
        title="Poista kohde"
        message="Haluatko varmasti poistaa tämän kohteen?\n\nTämä poistaa pysyvästi kaikki siihen liittyvät keskukset, ryhmät ja mittaustulokset."
      />
    </>
  );
}