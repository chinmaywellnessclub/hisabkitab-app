import { balance, money, type Customer, type StoreData } from '@/lib/hisab';
import { invoiceDate, downloadInvoice } from '@/lib/invoice';
export async function shareStatement(data:StoreData,customer:Customer){
 const entries=data.ledger.filter(e=>e.customer_id===customer.id).sort((a,b)=>a.created_at.localeCompare(b.created_at));
 const pages=Math.max(1,Math.ceil(entries.length/20));const files:File[]=[];
 for(let page=0;page<pages;page++){
  const canvas=document.createElement('canvas');canvas.width=1000;canvas.height=2000;const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Statement image nahi ban payi');
  ctx.fillStyle='white';ctx.fillRect(0,0,1000,2000);ctx.fillStyle='#146B4E';ctx.fillRect(0,0,1000,210);ctx.fillStyle='white';ctx.font='bold 32px sans-serif';ctx.fillText(data.shop.name,40,60);ctx.font='25px sans-serif';ctx.fillText(customer.name+' · HISAB (LEDGER)',40,115);ctx.fillText('Baaki '+money(balance(data,customer.id)),40,165);
  let y=270;ctx.fillStyle='#6B7470';ctx.font='19px sans-serif';ctx.fillText('Tarikh / Hisab',40,y);ctx.fillText('Amount',700,y);ctx.fillText('Balance',840,y);y+=45;
  for(const entry of entries.slice(page*20,(page+1)*20)){
   ctx.fillStyle=entry.amount<0?'#146B4E':'#C8193A';ctx.font='bold 22px sans-serif';ctx.fillText(entry.type,40,y,620);ctx.fillText((entry.amount<0?'− ':'+ ')+money(Math.abs(entry.amount)),700,y,135);ctx.fillStyle='#6B7470';ctx.font='20px sans-serif';ctx.fillText(money(entry.balance_after),840,y,120);ctx.font='17px sans-serif';ctx.fillText(invoiceDate(entry.created_at)+' · '+(entry.bill_no||entry.mode),40,y+26,630);if(entry.note)ctx.fillText(entry.note,40,y+48,900);y+=78;
  }
  ctx.fillStyle='#6B7470';ctx.font='18px sans-serif';ctx.fillText(`Hisab Kitab · ${page+1} / ${pages}`,40,1960);
  const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('Statement save nahi hua')),'image/png'));
  files.push(new File([blob],`khaata-${customer.id}-${page+1}.png`,{type:'image/png'}));
 }
 if(navigator.canShare?.({files})&&navigator.share){await navigator.share({files,title:customer.name+' ka khaata'});}
 else files.forEach((file,i)=>downloadInvoice(file,`khaata-${customer.id}-${i+1}`));
}
