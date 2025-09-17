"use client";

import { useState } from "react";
import { signOut } from "../actions/auth";
import Link from "next/link";

export default function Dashboard() {
  const [message, setMessage] = useState("");

  async function handleLogout() {
    const result = await signOut();

    if (result.error) {
      setMessage("Virhe: " + result.error);
    } else {
      window.location.href = "/"; // 👉 возвращаем на страницу входа
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 text-center">
          Dashboard
        </h1>
        <p className="mt-4 text-center text-gray-500">
          Tämä on Valosel-sovelluksen työtila.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4">
          {/* 🔹 Кнопка перехода на страницу объектов */}
          <Link
            href="/dashboard/kohteet"
            className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            ➜ Siirry kohteisiin
          </Link>

          {/* 🔹 Кнопка выхода */}
          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white shadow hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            Kirjaudu ulos
          </button>
        </div>

        {message && (
          <p className="mt-4 text-center text-red-500">{message}</p>
        )}
      </div>
    </main>
  );
}
