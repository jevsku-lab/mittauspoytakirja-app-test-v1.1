// Файл: app/actions/kohde.ts (Полная и правильная версия)
"use client";

import { createBrowserSupabase } from "../../lib/supabaseBrowser";

export type Kohde = {
  id: string;
  name: string;
  address: string | null;
  customer: string | null;
  created_at: string;
};

// --- Получить список всех объектов ---
export async function listKohde(): Promise<Kohde[]> {
  const supabase = createBrowserSupabase();
  const { data, error } = await supabase
    .from("kohde")
    .select("id, name, address, customer, created_at")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data ?? [];
}

// --- Создать новый объект ---
export async function createKohde(input: {
  name: string;
  address?: string;
  customer?: string;
}) {
  const supabase = createBrowserSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Et ole kirjautunut sisään");

  const { error } = await supabase.from("kohde").insert({
    user_id: user.id,
    name: input.name,
    address: input.address,
    customer: input.customer,
  });

  if (error) throw new Error(error.message);
}

// --- Удалить объект ---
export async function deleteKohde(id: string) {
  const supabase = createBrowserSupabase();
  const { error } = await supabase.from("kohde").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

// --- Получить один объект по ID ---
export async function getKohde(id: string): Promise<Kohde | null> {
  const supabase = createBrowserSupabase();
  const { data, error } = await supabase
    .from("kohde")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw new Error(error.message);
  return data;
}

// --- Обновить данные объекта ---
export async function updateKohde(
  id: string,
  data: { name: string; address?: string; customer?: string }
) {
  const supabase = createBrowserSupabase();
  const { error } = await supabase
    .from("kohde")
    .update({
      name: data.name,
      address: data.address,
      customer: data.customer,
    })
    .eq("id", id);

  if (error) throw new Error(error.message);
}