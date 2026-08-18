export const rupiah = value => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value || 0));
export const dateID = value => new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(`${value}T00:00:00`));
export const compactAmount = value => { const amount=Number(value||0); if(amount>=1000000) return `${(amount/1000000).toLocaleString('id-ID',{maximumFractionDigits:1})}JT`; if(amount>=1000) return `${(amount/1000).toLocaleString('id-ID',{maximumFractionDigits:1})}K`; return String(amount); };
export const dateInput = () => new Date().toISOString().slice(0, 10);
export const escapeHtml = text => String(text || '').replace(/[&<>'"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#39;', '"':'&quot;' }[c]));
export function totals(transactions) { return transactions.reduce((a, t) => ({ income: a.income + (t.type === 'income' ? Number(t.amount) : 0), expense: a.expense + (t.type === 'expense' ? Number(t.amount) : 0) }), { income: 0, expense: 0 }); }
export function downloadCsv(rows, filename) {
  const quote = value => `"${String(value ?? '').replaceAll('"', '""')}"`;
  const csv = '\uFEFF' + rows.map(row => row.map(quote).join(';')).join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: filename }); link.click(); URL.revokeObjectURL(url);
}
