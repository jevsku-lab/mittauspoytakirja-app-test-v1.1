// Файл: app/actions/keskus.ts (Финальная версия)
"use client";

import { createBrowserSupabase } from "../../lib/supabaseBrowser";

export type Keskus = {
  id: string;
  kohde_id: string;
  user_id: string;
  created_at: string;
  name: string;
  tunnus?: string | null;
  details: any;
};

export async function listKeskusByKohde(kohdeId: string): Promise<Keskus[]> {
  const supabase = createBrowserSupabase();
  const { data, error } = await supabase.from("keskukset").select("*").eq("kohde_id", kohdeId).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function createKeskus(input: { kohde_id: string; name: string; tunnus?: string }) {
  const supabase = createBrowserSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Et ole kirjautunut sisään");
  const { error } = await supabase.from("keskukset").insert({ user_id: user.id, kohde_id: input.kohde_id, name: input.name, tunnus: input.tunnus });
  if (error) throw new Error(error.message);
}

export async function deleteKeskus(id: string) {
  const supabase = createBrowserSupabase();
  const { error } = await supabase.from("keskukset").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function getKeskus(id: string): Promise<Keskus | null> {
  const supabase = createBrowserSupabase();
  const { data, error } = await supabase.from("keskukset").select("*").eq("id", id).single();
  if (error) throw new Error(error.message);
  return data;
}

export async function updateKeskus(id: string, data: { name: string; tunnus?: string }) {
  const supabase = createBrowserSupabase();
  const { error } = await supabase.from("keskukset").update({ name: data.name, tunnus: data.tunnus }).eq("id", id);
  if (error) throw new Error(error.message);
}

export async function updateKeskusDetails(id: string, detailsPatch: Record<string, any>) {
  const supabase = createBrowserSupabase();
  const current = await getKeskus(id);
  const nextDetails = { ...(current?.details ?? {}), ...detailsPatch };
  const { error } = await supabase.from("keskukset").update({ details: nextDetails }).eq("id", id);
  if (error) throw new Error(error.message);
}