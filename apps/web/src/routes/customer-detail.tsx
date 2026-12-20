import { Link } from 'react-router';
import type { Route } from './+types/customer-detail';
import { seo } from '@/lib/seo';
import { socialImage } from '@/lib/hisab';
import { AppHeader } from '@/components/app-header';
import { CustomerLedger } from '@/components/customers/customer-ledger';
import { useStore } from '@/components/store-provider';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Customer ka hisab — Hisab Kitab',description:'Customer ke bills, udhari aur payment entries dekhein. Har len-den ko ledger mein record karein aur baaki amount ek nazar mein samjhein.',image:socialImage,noindex:true});}
export default function CustomerDetail({params}:Route.ComponentProps){const {data,loading}=useStore();const customer=data.customers.find(c=>c.id===params.id);return <main className="screen-enter"><AppHeader title={customer?.name||'Customer ka hisab'} back="/customers"/>{customer?<CustomerLedger customer={customer}/>:<div className="page-content text-center"><p>{loading?'Data load ho raha hai...':'Customer nahi mila'}</p><Link to="/customers" className="primary-button mt-4">Customers pe wapas</Link></div>}</main>}
