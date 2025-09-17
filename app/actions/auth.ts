"use client";

import { createBrowserSupabase } from "../../lib/supabaseBrowser";

// 🔑 Вход
export async function signIn(email: string, password: string) {
  const supabase = createBrowserSupabase();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: error.message };
  return { user: data.user, session: data.session };
}

// 🆕 Регистрация
export async function signUp(email: string, password: string) {
  const supabase = createBrowserSupabase();
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return { error: error.message };
  return { user: data.user };
}

// 🚪 Выход
export async function signOut() {
  const supabase = createBrowserSupabase();
  const { error } = await supabase.auth.signOut();
  if (error) return { error: error.message };
  return { success: true };
}
