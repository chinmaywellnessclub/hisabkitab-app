import { Link } from 'react-router';
import type { Route } from './+types/bill-detail';
import { seo } from '@/lib/seo';
import { socialImage } from '@/lib/hisab';
import { AppHeader } from '@/components/app-header';
import { BillDetail } from '@/components/bills/bill-detail';
import { useStore } from '@/components/store-provider';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Bill ka record — Hisab Kitab',description:'Bill ke products, quantity, discount aur total ka hisab dekhein. Customer ka bill print karein ya record ke liye download karein.',image:socialImage,noindex:true});}
export default function BillPage({params}:Route.ComponentProps){const {data,loading}=useStore();const bill=data.bills.find(b=>b.id===params.id);return <main className="screen-enter"><AppHeader title={bill?.bill_no||'Bill ka record'} back="/bills"/>{bill?<BillDetail bill={bill}/>:<div className="page-content text-center"><p>{loading?'Bill load ho raha hai...':'Bill nahi mila'}</p><Link to="/bills" className="primary-button mt-5">All Bills pe wapas</Link></div>}</main>}
