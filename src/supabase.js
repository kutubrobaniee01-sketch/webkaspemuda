import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './supabase-config.js';

if (!SUPABASE_URL.startsWith('https://') || SUPABASE_ANON_KEY === 'PASTE_ANON_KEY_DI_SINI') {
  throw new Error('Supabase belum dikonfigurasi. Isi src/supabase-config.js terlebih dahulu.');
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
