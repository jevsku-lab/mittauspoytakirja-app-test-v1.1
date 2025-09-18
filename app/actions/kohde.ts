// Файл: app/actions/kohde.ts (Финальная, правильная версия)
"use client";
import { createBrowserSupabase } from "../../lib/supabaseBrowser";

export type Kohde = {
  id: string;
  created_at: string;
  tyonumero?: string | null;
  kohteen_yksilointi?: string | null;
  katuosoite?: string | null;
  postinumero?: string | null;
  postitoimipaikka?: string | null;
  tilaava_yritys_nimi?: string | null;
  tilaava_yritys_osoite?: string | null;
  yhteyshenkilo_nimi?: string | null;
  yhteyshenkilo_puhelin?: string | null;
  yhteyshenkilo_sahkoposti?: string | null;
};

export async function listKohde(): Promise<Kohde[]> {
  const supabase = createBrowserSupabase();
  const { data, error } = await supabase.from("kohde").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function createKohde(input: Partial<Omit<Kohde, 'id' | 'created_at'>>) {
  const supabase = createBrowserSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Et ole kirjautunut sisään");
  const { error } = await supabase.from("kohde").insert({ ...input, user_id: user.id });
  if (error) throw new Error(error.message);
}

export async function getKohde(id: string): Promise<Kohde | null> {
  const supabase = createBrowserSupabase();
  const { data, error } = await supabase.from("kohde").select("*").eq("id", id).single();
  if (error) throw new Error(error.message);
  return data;
}

export async function updateKohde(id: string, data: Partial<Omit<Kohde, 'id' | 'created_at'>>) {
  const supabase = createBrowserSupabase();
  const { error } = await supabase.from("kohde").update(data).eq("id", id);
  if (error) throw new Error(error.message);
}

export async function deleteKohde(id: string) {
  const supabase = createBrowserSupabase();
  const { error } = await supabase.from("kohde").delete().eq("id", id);
  if (error) throw new Error(error.message);
}