"use client";

import { useState } from "react";
import { signIn, signUp, signOut } from "./actions/auth";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isRegister, setIsRegister] = useState(false); // 👈 регистрация / вход
  const [isLoggedIn, setIsLoggedIn] = useState(false); // 👈 статус пользователя

  async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  console.log("submit clicked", { isRegister, email }); // <— лог №1  

  if (isRegister) {
    const result = await signUp(email, password);
    console.log("signUp result", result); // <— лог №2

    if (result.error) {
      setMessage("Virhe: " + result.error);
      setIsError(true);
    } else {
      setMessage("Tili luotu! ✅ Tarkista sähköposti vahvistusta varten.");
      setIsError(false);
      setIsRegister(false);
    }
  } else {
    const result = await signIn(email, password);
    console.log("signIn result", result); // <— лог №2

    if (result.error) {
      setMessage("Virhe: " + result.error);
      setIsError(true);
    } else {
      setMessage("Kirjautuminen onnistui! ✅");
      setIsError(false);
      setIsLoggedIn(true);

      // 👉 редирект делаем только если вход успешный
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1000);
    }
  }
}


  async function handleLogout() {
    const result = await signOut();

    if (result.error) {
      setMessage("Virhe: " + result.error);
      setIsError(true);
    } else {
      setMessage("Uloskirjautuminen onnistui! ✅");
      setIsError(false);
      setIsLoggedIn(false);
      setEmail("");
      setPassword("");
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-center text-gray-800">Valosel Oy</h1>
        <p className="mt-2 text-center text-gray-500">
          {isRegister
            ? "Luo uusi käyttäjätili"
            : isLoggedIn
            ? "Olet kirjautunut sisään"
            : "Tervetuloa dokumentointiin"}
        </p>

        {!isLoggedIn ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Sähköposti
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1 block w-full rounded-lg border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                placeholder="nimi@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Salasana
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1 block w-full rounded-lg border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                placeholder="********"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 py-3 px-4 font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
            >
              {isRegister ? "Luo tili" : "Kirjaudu sisään"}
            </button>
          </form>
        ) : (
          <div className="mt-6">
            <button
              onClick={handleLogout}
              className="w-full rounded-lg bg-red-600 py-3 px-4 font-semibold text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
            >
              Kirjaudu ulos
            </button>
          </div>
        )}

        {message && (
          <p
            className={`mt-4 text-center ${
              isError ? "text-red-500" : "text-green-600"
            }`}
          >
            {message}
          </p>
        )}

        {!isLoggedIn && (
          <div className="mt-6 text-center">
            {isRegister ? (
              <p className="text-sm">
                Onko sinulla jo tili?{" "}
                <button
                  type="button"
                  onClick={() => setIsRegister(false)}
                  className="text-blue-600 hover:underline"
                >
                  Kirjaudu sisään
                </button>
              </p>
            ) : (
              <p className="text-sm">
                Ei vielä tiliä?{" "}
                <button
                  type="button"
                  onClick={() => setIsRegister(true)}
                  className="text-blue-600 hover:underline"
                >
                  Luo uusi tili
                </button>
              </p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
