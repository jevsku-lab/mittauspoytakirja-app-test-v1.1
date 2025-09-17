// Файл: app/components/ryhma/RyhmaForm.tsx

"use client";

import { useState } from "react";
// Убедимся, что путь здесь правильный. От app/components/ryhma/ до app/actions/
import { createRyhma } from "../../actions/ryhma";

type Props = {
  keskusId: string;
  onCreated: () => void;
};

export default function RyhmaForm({ keskusId, onCreated }: Props) {
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setErr("Ryhmän nimi tai numero vaaditaan");
      return;
    }

    setBusy(true);
    setErr("");

    try {
      await createRyhma({ keskus_id: keskusId, group_name: name });
      setName("");
      onCreated();
    } catch (e: any) {
      setErr(e.message ?? "Virhe");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-xl border bg-white p-4 shadow"
    >
      <h2 className="text-lg font-semibold">Luo uusi ryhmä</h2>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Ryhmän nimi tai numero *
        </label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Esim. 01, Valaistus"
          required
          className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
        />
      </div>
      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {busy ? "Luodaan..." : "Luo ryhmä"}
      </button>
      {err && <p className="text-sm text-red-600">{err}</p>}
    </form>
  );
}