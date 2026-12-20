import { useState } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { Dialog,DialogContent,DialogTitle,DialogDescription } from '@/components/ui/dialog';
import { useStore } from '@/components/store-provider';
import { LedgerSheet } from '@/components/customers/ledger-sheet';
import { balance,initials,money,type Customer } from '@/lib/hisab';
export function UdhariPicker({open,onClose}:{open:boolean;onClose:()=>void}){
 const {data}=useStore();const [selected,setSelected]=useState<Customer|null>(null);const [query,setQuery]=useState('');const customers=data.customers.filter(c=>balance(data,c.id)>0&&c.name.toLowerCase().includes(query.toLowerCase())).sort((a,b)=>balance(data,b.id)-balance(data,a.id));
 return <><Dialog open={open&&!selected} onOpenChange={value=>{if(!value)onClose();}}><DialogContent className="bottom-sheet"><div className="sheet-handle"/><DialogTitle>Udhari Payment</DialogTitle><DialogDescription>Payment ka hisab jodne ke liye customer chunein.</DialogDescription><div className="relative mt-3"><Search size={17} className="absolute left-4 top-4 text-muted-foreground"/><input className="field pl-11" placeholder="Customer khojein..." aria-label="Customer khojein" value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="divide-y">{customers.map((c,i)=><button key={c.id} onClick={()=>setSelected(c)} className="customer-row"><span className={`customer-avatar avatar-${i%4}`}>{initials(c.name)}</span><span className="flex-1 text-left text-sm font-bold">{c.name}</span><b className="number text-destructive">{money(balance(data,c.id))}</b><ChevronRight size={17}/></button>)}{!customers.length&&<p className="py-8 text-center text-xs text-muted-foreground">{query?'Koi customer nahi mila':'Sabka hisab clear hai!'}</p>}</div></DialogContent></Dialog>{selected&&<LedgerSheet key={selected.id} customer={selected} kind="payment" onClose={()=>{setSelected(null);onClose();}}/>}</>;
}
