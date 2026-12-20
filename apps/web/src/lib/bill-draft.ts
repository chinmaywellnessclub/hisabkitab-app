import type { BillItem, StoreData } from '@/lib/hisab';
export type Discount = { type: '₹' | '%'; value: number };
export type Allocation = { cash: number; card: number; upi: number; udhari: number };
export function draftItems(data: StoreData, quantities: Record<string, number>, rates: Record<string, number>): BillItem[] {
 return data.products.filter(p => (quantities[p.id] || 0) > 0).map(p => {
  const rate = rates[p.id] ?? p.sell_price;
  return { product_id: p.id, name: p.name, unit: p.unit, qty: quantities[p.id], rate, purchase_rate: p.purchase_price, amount: Math.round(rate * quantities[p.id] * 100) / 100 };
 });
}
export function billTotals(items: BillItem[], discount: Discount) {
 const subtotal = Math.round(items.reduce((sum, item) => sum + item.amount, 0) * 100) / 100;
 const reduction = Math.round((discount.type === '%' ? subtotal * discount.value / 100 : discount.value) * 100) / 100;
 return { subtotal, reduction, total: Math.max(0, Math.round((subtotal - reduction) * 100) / 100) };
}
export function nextBillNumber(data: StoreData) { return 'INV-' + (Math.max(124, ...data.bills.map(b => Number(b.bill_no.replace('INV-', '')) || 0)) + 1); }
export function changeBreakdown(amount: number) {
 let remaining = Math.round(amount * 100);
 return [500, 200, 100, 50, 20, 10, 5, 2, 1, 0.5, 0.25, 0.1, 0.05, 0.01].flatMap(value => {
  const count = Math.floor(remaining / Math.round(value * 100)); remaining -= count * Math.round(value * 100);
  return count ? [{ value, count }] : [];
 });
}
