// app/dashboard/layout.tsx
import { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabase } from "../../lib/supabaseServer";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const supabase = createServerSupabase();

  // Серверная проверка: если не залогинен — уводим на страницу входа
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/");

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
          <Link href="/dashboard" className="text-lg font-semibold">
            Valosel App
          </Link>

          <nav className="flex items-center gap-4 text-sm">
            <Link href="/dashboard/kohteet" className="text-gray-700 hover:text-black">
              Kohteet
            </Link>

            {/* можно добавить: <Link href="/dashboard/settings">Asetukset</Link> */}

            {/* Кнопка выхода — клиентский компонент */}
            <LogoutButton />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl p-6">{children}</main>
    </div>
  );
}

// Вкладываем клиентский компонент прямо в этот файл через динамический импорт
// (или вынеси в отдельный файл, как ниже в п.2)
import dynamic from "next/dynamic";
const LogoutButton = dynamic(() => import("../components/LogoutButton"), { ssr: false });
