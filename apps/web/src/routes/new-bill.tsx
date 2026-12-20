import type { Route } from './+types/new-bill';
import { seo } from '@/lib/seo';
import { socialImage } from '@/lib/hisab';
import { BillWizard } from '@/components/bills/bill-wizard';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Naya Bill Banayein — Hisab Kitab',description:'Customer aur products chunein, phir pehle se hue len-den ka bill record karein. Stock aur udhari ka hisab saath mein update hota hai.',image:socialImage,noindex:true});}
export default function NewBill(){return <main className="screen-enter"><BillWizard/></main>}
