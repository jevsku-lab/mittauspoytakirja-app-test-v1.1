// app/components/LogoutButton.tsx
"use client";

import { useTransition } from "react";
import { signOut } from "../actions/auth";

export default function LogoutButton() {
  const [pending, startTransition] = useTransition();

  return (
    <button
      onClick={() => startTransition(async () => {
        await signOut();
        window.location.href = "/"; // после логаута — на страницу входа
      })}
      className="rounded-lg bg-red-600 px-3 py-1.5 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
      disabled={pending}
    >
      {pending ? "Ulos…" : "Kirjaudu ulos"}
    </button>
  );
}
