import { UserRound } from 'lucide-react';
import { useStore } from '@/components/store-provider';
import { initials } from '@/lib/hisab';
export function CustomerCard({customerId,onChange}:{customerId:string|null;onChange:()=>void}) { const {data}=useStore();const customer=data.customers.find(c=>c.id===customerId);return <div className="panel mb-5 flex items-center gap-3 p-4"><span className="customer-avatar avatar-0">{customer?initials(customer.name):<UserRound size={22}/>}</span><b className="flex-1 text-sm">{customer?.name||'Walk-in'}</b><button onClick={onChange} className="change-button">Badlein</button></div>; }
