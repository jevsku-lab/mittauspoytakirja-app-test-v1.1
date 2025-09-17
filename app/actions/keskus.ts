// app/actions/keskus.ts

// ЭТА СТРОКА КРИТИЧЕСКИ ВАЖНА!
"use client";

import { createBrowserSupabase } from "../../lib/supabaseBrowser";

// Определяем тип для объекта "Щит"
export type Keskus = {
  id: string;
  kohde_id: string;
  user_id: string;
  created_at: string;
  name: string;
  details: any; // jsonb
};

// --- Функция для получения списка щитов для конкретного объекта ---
export async function listKeskusByKohde(kohdeId: string): Promise<Keskus[]> {
  const supabase = createBrowserSupabase();
  const { data, error } = await supabase
    .from("keskukset")
    .select("*")
    .eq("kohde_id", kohdeId)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data ?? [];
}

// --- Функция для создания нового щита ---
export async function createKeskus(input: { kohde_id: string; name: string }) {
  const supabase = createBrowserSupabase();

  // 1) Получаем текущего пользователя
  const { data: { user }, error: userErr } = await supabase.auth.getUser();
  if (userErr) throw new Error(userErr.message);
  if (!user) throw new Error("Et ole kirjautunut sisään");

  // 2) Вставляем данные с user_id и kohde_id
  const { error } = await supabase.from("keskukset").insert({
    user_id: user.id,
    kohde_id: input.kohde_id,
    name: input.name,
  });

  if (error) throw new Error(error.message);
}

// --- Функция для удаления щита ---
export async function deleteKeskus(id: string) {
  const supabase = createBrowserSupabase();
  const { error } = await supabase.from("keskukset").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

// --- НОВАЯ ФУНКЦИЯ: Получить один щит по ID ---
export async function getKeskus(id: string): Promise<Keskus | null> {
  const supabase = createBrowserSupabase();
  const { data, error } = await supabase
    .from("keskukset")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw new Error(error.message);
  return data;
}

// --- НОВАЯ ФУНКЦИЯ: Обновить поле 'details' у щита ---
export async function updateKeskusDetails(id: string, detailsPatch: Record<string, any>) {
  const supabase = createBrowserSupabase();

  // Безопасное обновление JSONB: сначала читаем, потом объединяем
  const current = await getKeskus(id);
  const nextDetails = { ...(current?.details ?? {}), ...detailsPatch };

  const { error } = await supabase
    .from("keskukset")
    .update({ details: nextDetails })
    .eq("id", id);

  if (error) throw new Error(error.message);
}