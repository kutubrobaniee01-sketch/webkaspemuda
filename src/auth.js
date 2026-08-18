import { supabase } from './supabase.js';

let session = null;
export async function initializeAuth() { const { data, error } = await supabase.auth.getSession(); if (error) throw error; session = data.session; supabase.auth.onAuthStateChange((_event, nextSession) => { session = nextSession; }); }
export function getSession() { return session; }
export async function login(email, password) { const { data, error } = await supabase.auth.signInWithPassword({ email:email.trim(), password }); if (error) throw error; session = data.session; return true; }
export async function logout() { const { error } = await supabase.auth.signOut(); if (error) throw error; session = null; }
export function isTreasurer() { return Boolean(session); }
