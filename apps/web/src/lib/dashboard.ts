import { dateKey, balance, type StoreData } from '@/lib/hisab';
export const periods=['Today','Yesterday','7 Days','Month','Year'];
export function dashboardStats(data:StoreData,period:string,now:string){
 const current=new Date(now);const key=dateKey(now);const previous=dateKey(new Date(current.getTime()-86400000).toISOString());
 const within=(date:string)=>{const d=dateKey(date);if(period==='Today')return d===key;if(period==='Yesterday')return d===previous;if(period==='7 Days')return d<=key&&new Date(d).getTime()>=new Date(key).getTime()-6*86400000;if(period==='Month')return d.slice(0,7)===key.slice(0,7);return d.slice(0,4)===key.slice(0,4);};
 const bills=data.bills.filter(b=>within(b.created_at));const payments=data.ledger.filter(l=>l.amount<0&&within(l.created_at));
 const totals={cash:0,card:0,upi:0,udhari:0};bills.forEach(b=>{totals.cash+=b.split?.cash||0;totals.card+=b.split?.card||0;totals.upi+=b.split?.upi||0;totals.udhari+=b.split?.udhari||0;});
 const received={Cash:0,UPI:0,Card:0};payments.forEach(l=>{if(l.mode in received)received[l.mode as keyof typeof received]-=l.amount;});
 return {bills,sales:bills.reduce((s,b)=>s+b.total,0),profit:bills.reduce((s,b)=>s+b.profit,0),returned:payments.reduce((s,l)=>s-l.amount,0),cash:totals.cash+received.Cash,outstanding:balance(data),totals,received,items:bills.reduce((s,b)=>s+b.items.reduce((n,i)=>n+i.qty,0),0),discount:bills.reduce((s,b)=>s+b.subtotal-b.total,0),walkin:bills.filter(b=>!b.customer_id).length};
}
