import { z } from 'zod';
import type { StoreData } from '@/lib/hisab';
const text=z.string().max(10000);const id=z.string().min(1).max(100);const amount=z.number().finite();const nonnegative=amount.min(0);const date=z.string().refine(v=>Number.isFinite(Date.parse(v)),'Sahi tarikh honi chahiye');
const product=z.object({id,name:text.min(1),emoji_image:z.string().max(3000000),unit:text,sell_price:nonnegative,purchase_price:nonnegative,stock_qty:nonnegative,low_stock_limit:nonnegative,bg_color:text,created_at:date});
const customer=z.object({id,name:text.min(1),whatsapp:text,address:text.optional(),created_at:date});
const item=z.object({product_id:id,name:text,unit:text,qty:nonnegative,rate:nonnegative,purchase_rate:nonnegative,amount:nonnegative});
const bill=z.object({id,bill_no:text,customer_id:id.nullable().or(z.literal('')),items:z.array(item).max(500),subtotal:nonnegative,discount_type:text,discount_value:nonnegative,total:nonnegative,payment_mode:text,split:z.object({cash:nonnegative,card:nonnegative,upi:nonnegative,udhari:nonnegative}),cash_received:nonnegative,change_returned:nonnegative,profit:amount,created_at:date});
const ledger=z.object({id,customer_id:id,type:text,amount,mode:text,note:text,bill_no:text,balance_after:amount,created_at:date});
const shop=z.object({id,name:text.min(1),address:text,owner_phone:text,upi_id:text,upi_name:text,trial_started_at:date,is_active:z.boolean(),bill_footer:text.optional(),low_stock_default:nonnegative.optional(),last_backup_at:z.string().optional()});
const schema=z.object({shop,products:z.array(product).max(1000),customers:z.array(customer).max(1000),bills:z.array(bill).max(1000),ledger:z.array(ledger).max(1000)});
export function parseBackup(value:unknown):StoreData{
 const result=schema.safeParse(value);if(!result.success)throw new Error('Yeh sahi Hisab Kitab backup nahi hai. Apni JSON backup file chunein.');
 const data=result.data;
 for(const list of [data.products,data.customers,data.bills,data.ledger])if(new Set(list.map(r=>r.id)).size!==list.length)throw new Error('Backup mein duplicate records hain.');
 const customers=new Set(data.customers.map(c=>c.id));if(data.bills.some(b=>b.customer_id&&!customers.has(b.customer_id))||data.ledger.some(l=>!customers.has(l.customer_id)))throw new Error('Backup mein customer ka record missing hai.');
 return data;
}
export function downloadJson(data:StoreData,stamp:string){const url=URL.createObjectURL(new Blob([JSON.stringify({version:1,exported_at:stamp,...data},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=`hisab-kitab-backup-${stamp.slice(0,10)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
