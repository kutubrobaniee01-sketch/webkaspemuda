-- Jalankan seluruh skrip ini di Supabase Dashboard > SQL Editor > New query.

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('income', 'expense')),
  category text not null,
  amount bigint not null check (amount > 0),
  description text not null default '',
  transaction_date date not null,
  receipt_image text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists transactions_date_idx on public.transactions (transaction_date desc);

alter table public.transactions enable row level security;

-- Semua anggota boleh melihat data kas.
drop policy if exists "Anggota dapat melihat transaksi" on public.transactions;
drop policy if exists "Bendahara dapat menambah transaksi" on public.transactions;
drop policy if exists "Bendahara dapat mengubah transaksi" on public.transactions;
drop policy if exists "Bendahara dapat menghapus transaksi" on public.transactions;
create policy "Anggota dapat melihat transaksi"
on public.transactions for select to anon, authenticated using (true);

-- Hanya akun yang telah login (akun bendahara) dapat mengubah catatan.
create policy "Bendahara dapat menambah transaksi"
on public.transactions for insert to authenticated with check (true);
create policy "Bendahara dapat mengubah transaksi"
on public.transactions for update to authenticated using (true) with check (true);
create policy "Bendahara dapat menghapus transaksi"
on public.transactions for delete to authenticated using (true);

-- Bucket bukti nota. Buat bucket sebagai Public agar foto dapat dilihat anggota.
insert into storage.buckets (id, name, public)
values ('receipts', 'receipts', true)
on conflict (id) do update set public = true;

drop policy if exists "Publik dapat melihat bukti" on storage.objects;
drop policy if exists "Bendahara dapat mengunggah bukti" on storage.objects;
drop policy if exists "Bendahara dapat memperbarui bukti" on storage.objects;
drop policy if exists "Bendahara dapat menghapus bukti" on storage.objects;
create policy "Publik dapat melihat bukti"
on storage.objects for select to anon, authenticated using (bucket_id = 'receipts');
create policy "Bendahara dapat mengunggah bukti"
on storage.objects for insert to authenticated with check (bucket_id = 'receipts');
create policy "Bendahara dapat memperbarui bukti"
on storage.objects for update to authenticated using (bucket_id = 'receipts');
create policy "Bendahara dapat menghapus bukti"
on storage.objects for delete to authenticated using (bucket_id = 'receipts');
