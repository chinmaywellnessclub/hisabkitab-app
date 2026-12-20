import { useState } from 'react';
import { Printer, Download, Share2 } from 'lucide-react';
import { Link } from 'react-router';
import { useStore } from '@/components/store-provider';
import { WhatsappIcon } from '@/components/whatsapp-icon';
import { type Bill } from '@/lib/hisab';
import { invoiceText,invoicePng,downloadInvoice } from '@/lib/invoice';
import { InvoiceReceipt } from '@/components/bills/invoice-receipt';
export function BillDetail({bill}:{bill:Bill}){
 const {data}=useStore();const [busy,setBusy]=useState(false);const [error,setError]=useState('');const customer=data.customers.find(c=>c.id===bill.customer_id);
 async function exportBill(share=false){setBusy(true);setError('');try{const blob=await invoicePng(data,bill);const file=new File([blob],bill.bill_no+'.png',{type:'image/png'});if(share&&navigator.canShare?.({files:[file]})&&navigator.share)await navigator.share({files:[file],title:bill.bill_no});else if(share&&navigator.share)await navigator.share({title:bill.bill_no,text:invoiceText(data,bill)});else downloadInvoice(blob,bill.bill_no);}catch(e){if(!(e instanceof Error&&e.name==='AbortError'))setError('Bill share/save nahi hua. Dobara try karein.');}finally{setBusy(false);}}
 const digits=customer?.whatsapp.replace(/\D/g,'')||'';
 return <section className="page-content"><InvoiceReceipt bill={bill}/><div className="mt-5 grid grid-cols-2 gap-3"><button disabled={busy} onClick={()=>exportBill(true)} className="secondary-button"><Share2 size={17}/>Share</button><button disabled={busy} onClick={()=>exportBill()} className="primary-button"><Download size={17}/>{busy?'Rukiye...':'Save'}</button></div><button className="whatsapp-button mt-3" onClick={()=>window.open(`https://wa.me/${digits.length===10?'91'+digits:digits}?text=${encodeURIComponent(invoiceText(data,bill))}`,'_blank','noopener,noreferrer')}><WhatsappIcon size={20}/>WhatsApp pe Bhejein</button><button onClick={()=>window.print()} className="secondary-button mt-3 w-full text-xs"><Printer size={17}/>Print Karein</button>{customer&&<Link to={`/customers/${customer.id}`} className="secondary-button mt-3">{customer.name} ka khaata →</Link>}{error&&<p role="alert" className="mt-3 text-xs text-destructive">{error}</p>}</section>;
}
