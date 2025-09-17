// app/actions/ryhma.ts
"use client";

import { createBrowserSupabase } from "../../lib/supabaseBrowser";

// ИСПРАВЛЕНО: Тип переименован в Ryhma
export type Ryhma = {
  id: string;
  keskus_id: string; // Связь с щитом
  standard: string | null;
  data: any; // jsonb
  created_at: string;
};

// ИСПРАВЛЕНО: Функция переименована и ищет по keskusId
export async function listRyhmaByKeskus(keskusId: string): Promise<Ryhma[]> {
  const supabase = createBrowserSupabase();
  const { data, error } = await supabase
    .from("ryhmat") // ИСПРАВЛЕНО: Запрос к таблице "ryhmat"
    .select("id, keskus_id, standard, data, created_at")
    .eq("keskus_id", keskusId) // ИСПРАВЛЕНО: Фильтр по "keskus_id"
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data ?? [];
}

// ИСПРАВЛЕНО: Функция переименована и принимает keskus_id
export async function createRyhma(params: {
  keskus_id: string;
  group_name: string; // <-- ДОБАВИЛИ ЭТО СВОЙСТВО
}) {
  const supabase = createBrowserSupabase();
  const { data: { user }, error: userErr } = await supabase.auth.getUser();
  if (userErr) throw new Error(userErr.message);
  if (!user) throw new Error("Et ole kirjautunut sisään");

  const { error } = await supabase.from("ryhmat").insert({
    keskus_id: params.keskus_id,
    data: {
      date: new Date().toISOString().slice(0, 10),
      created_by: "mittaaja",
      note: "",
      group_name: params.group_name, // <-- ИСПОЛЬЗУЕМ ЕГО ЗДЕСЬ
    },
  });

  if (error) throw new Error(error.message);
}

// ИСПРАВЛЕНО: Функция переименована
export async function deleteRyhma(id: string) {
  const supabase = createBrowserSupabase();
  const { error } = await supabase.from("ryhmat").delete().eq("id", id); // ИСПРАВЛЕНО: Запрос к таблице "ryhmat"
  if (error) throw new Error(error.message);
}

// --- НОВАЯ ФУНКЦИЯ для получения ОДНОЙ группы по ID ---
export async function getRyhma(id: string): Promise<Ryhma | null> {
  const supabase = createBrowserSupabase();
  const { data, error } = await supabase
    .from("ryhmat")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw new Error(error.message);
  return data;
}

// --- НОВАЯ ФУНКЦИЯ для ОБНОВЛЕНИЯ данных группы ---
export async function updateRyhma(id: string, dataPatch: Record<string, any>) {
  const supabase = createBrowserSupabase();

  // Безопасное обновление: читаем текущие данные и объединяем их с новыми
  const current = await getRyhma(id);
  const nextData = { ...(current?.data ?? {}), ...dataPatch };

  const { error } = await supabase
    .from("ryhmat")
    .update({ data: nextData })
    .eq("id", id);

  if (error) throw new Error(error.message);
}