// Файл: app/dashboard/kohteet/page.tsx (Версия с кнопкой Muokkaa в списке)
"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { listKohde, deleteKohde, type Kohde } from "../../actions/kohde";
import { createBrowserSupabase } from "../../../lib/supabaseBrowser";

export default function KohteetPage() {
  const [allItems, setAllItems] = useState<Kohde[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const supabase = createBrowserSupabase();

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

  useEffect(() => {
    load();
  }, []);

  const filteredItems = useMemo(() => {
    if (!searchTerm) return allItems;
    const lowercasedTerm = searchTerm.toLowerCase();
    return allItems.filter(item => 
      item.name.toLowerCase().includes(lowercasedTerm) ||
      item.address?.toLowerCase().includes(lowercasedTerm) ||
      item.customer?.toLowerCase().includes(lowercasedTerm)
    );
  }, [searchTerm, allItems]);

  async function handleDelete(id: string) {
    if (!confirm("Poistetaanko kohde? Tämä poistaa myös kaikki siihen liittyvät keskukset ja ryhmät.")) return;
    await deleteKohde(id);
    await load();
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Kohteet</h1>
        <Link href="/dashboard/kohteet/new" className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">
          Luo uusi kohde
        </Link>
      </div>

      <div className="mb-6">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Hae nimellä, osoitteella tai asiakkaalla..."
          className="block w-full rounded-lg border-gray-300 px-4 py-3 shadow-sm"
        />
      </div>

      <div className="rounded-xl border bg-white p-4 shadow">
        {loading ? ( <p>Ladataan...</p> ) : filteredItems.length === 0 ? (
          <p>{searchTerm ? "Hakutuloksia ei löytynyt." : "Ei kohteita vielä."}</p>
        ) : (
          <ul className="divide-y">
            {filteredItems.map((k) => (
              <li key={k.id} className="flex items-center justify-between py-3">
                <div>
                  <div className="font-medium">{k.name}</div>
                  <div className="text-sm text-gray-500">
                    {k.address || "-"} · {k.customer || "-"}
                  </div>
                </div>
                {/* ИСПРАВЛЕННЫЙ БЛОК КНОПОК */}
                <div className="flex gap-3">
                  <Link
                    href={`/dashboard/kohteet/${k.id}/muokkaa`}
                    className="rounded-lg bg-gray-200 px-3 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-300"
                  >
                    Muokkaa
                  </Link>
                  <Link
                    href={`/dashboard/kohteet/${k.id}`}
                    className="rounded-lg bg-gray-800 px-3 py-1.5 text-sm font-semibold text-white"
                  >
                    Avaa
                  </Link>
                  <button
                    onClick={() => handleDelete(k.id)}
                    className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-semibold text-white"
                  >
                    Poista
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}