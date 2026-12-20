import { Link } from 'react-router';
import type { Route } from './+types/bill-ready';
import { seo } from '@/lib/seo';
import { socialImage } from '@/lib/hisab';
import { useStore } from '@/components/store-provider';
import { BillReady } from '@/components/bills/bill-ready';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Bill Taiyaar — Hisab Kitab',description:'Saved bill ka invoice dekhein, PNG save karein aur WhatsApp par customer ko bhejein.',image:socialImage,noindex:true});}
export default function ReadyPage({params}:Route.ComponentProps){const {data,loading}=useStore();const bill=data.bills.find(b=>b.id===params.id);return <main className="screen-enter">{bill?<BillReady bill={bill}/>:<section className="page-content"><h1 className="text-xl font-bold">Bill Taiyaar</h1><p className="mt-5">{loading?'Bill load ho raha hai...':'Bill nahi mila. Apne account mein login karke All Bills dekhein.'}</p><Link className="primary-button mt-5" to="/bills">All Bills</Link></section>}</main>}
