"use client";

import { useState } from "react";
import { createKohde } from "../../actions/kohde";

export default function KohdeForm({ onCreated }: { onCreated: () => void }) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [customer, setCustomer] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");

    try {
      if (!name.trim()) throw new Error("Nimi vaaditaan");
      await createKohde({ name, address, customer });
      setName("");
      setAddress("");
      setCustomer("");
      onCreated(); // обновим список
    } catch (e: any) {
      setErr(e.message ?? "Virhe");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border bg-white p-4 shadow">
      <div>
        <label className="block text-sm font-medium text-gray-700">Nimi *</label>
        <input
          className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Kohteen nimi"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Osoite</label>
        <input
          className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Katu 1, Kaupunki"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Asiakas</label>
        <input
          className="mt-1 block w-full rounded-lg border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
          placeholder="Yritys / Henkilö"
        />
      </div>

      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {busy ? "Tallennetaan..." : "Luo kohde"}
      </button>

      {err && <p className="text-sm text-red-600">{err}</p>}
    </form>
  );
}
