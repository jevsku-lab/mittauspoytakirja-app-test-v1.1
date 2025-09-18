// Файл: app/components/keskus/KeskusForm.tsx (Версия с двумя полями)
"use client";

import { useState } from "react";
import { createKeskus } from "../../actions/keskus";

type Props = {
  kohdeId: string;
  onCreated: () => void;
};

export default function KeskusForm({ kohdeId, onCreated }: Props) {
  const [name, setName] = useState("");
  const [tunnus, setTunnus] = useState(""); // Состояние для нового поля
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setErr("Nimi vaaditaan");
      return;
    }
    setBusy(true);
    setErr("");
    try {
      // Передаем оба поля в функцию создания
      await createKeskus({ kohde_id: kohdeId, name, tunnus });
      setName("");
      setTunnus(""); // Очищаем новое поле после создания
      onCreated();
    } catch (e: any)
       {
      setErr(e.message ?? "Virhe");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border bg-white p-4 shadow">
      <h2 className="text-lg font-semibold">Luo uusi keskus</h2>
      
      {/* Обертка для полей, чтобы они были в одну строку на больших экранах */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Keskuksen nimi *
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Esim. Pääkeskus"
            required
            className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"
          />
        </div>
        
        {/* НОВОЕ ПОЛЕ "TUNNUS" */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Tunnus
          </label>
          <input
            value={tunnus}
            onChange={(e) => setTunnus(e.target.value)}
            placeholder="Esim. PK"
            className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2"
          />
        </div>
      </div>

      {err && <p className="mt-2 text-sm text-red-600">{err}</p>}
      
      <button
        type="submit"
        disabled={busy}
        className="mt-4 w-full rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700"
      >
        {busy ? "..." : "Luo keskus"}
      </button>
    </form>
  );
}