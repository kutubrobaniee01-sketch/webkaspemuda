import { supabase } from './supabase.js';

let cache = [];
async function uploadReceipt(dataUrl) {
  if (!dataUrl?.startsWith('data:')) return dataUrl || '';
  const blob = await (await fetch(dataUrl)).blob();
  const extension = blob.type.split('/')[1] || 'jpg';
  const path = `${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from('receipts').upload(path, blob, { contentType:blob.type, upsert:false });
  if (error) throw error;
  return supabase.storage.from('receipts').getPublicUrl(path).data.publicUrl;
}
async function request(query) { const { data, error } = await query; if (error) throw error; return data; }
export async function initializeStorage(){cache=await request(supabase.from('transactions').select('*').order('transaction_date',{ascending:false}).order('created_at',{ascending:false}));return cache;}
export function getTransactions(){return [...cache];}
export async function saveTransaction(data){const receipt_image=await uploadReceipt(data.receipt_image);const item=await request(supabase.from('transactions').insert({...data,receipt_image}).select().single());cache.push(item);return item;}
export async function updateTransaction(id,data){const receipt_image=await uploadReceipt(data.receipt_image);const item=await request(supabase.from('transactions').update({...data,receipt_image,updated_at:new Date().toISOString()}).eq('id',id).select().single());cache=cache.map(t=>t.id===id?item:t);return item;}
export async function removeTransaction(id){await request(supabase.from('transactions').delete().eq('id',id));cache=cache.filter(t=>t.id!==id);}
