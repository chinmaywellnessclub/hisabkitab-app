import { useState } from 'react';
import { ReceiptText, ArrowDownToLine } from 'lucide-react';
import { Link } from 'react-router';
import { UdhariPicker } from '@/components/dashboard/udhari-picker';
export function DashboardActions(){const [open,setOpen]=useState(false);return <><div className="mb-5 grid grid-cols-2 gap-3"><Link to="/new-bill" className="primary-button text-sm"><ReceiptText size={19} strokeWidth={1.75}/>Add Bill</Link><button onClick={()=>setOpen(true)} className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#FCECEF] px-2 py-3 text-[12px] font-bold text-destructive"><ArrowDownToLine size={18} strokeWidth={1.75}/>Udhari Payment</button></div>{open&&<UdhariPicker open onClose={()=>setOpen(false)}/>}</>}
