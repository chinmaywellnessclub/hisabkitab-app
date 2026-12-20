import type { Route } from './+types/udhari';
import { seo } from '@/lib/seo';
import { socialImage } from '@/lib/hisab';
import { AppHeader } from '@/components/app-header';
import { CustomerList } from '@/components/customers/customer-list';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Udhari Data — Hisab Kitab',description:'Kul udhari baaki dekhein aur customer ka ledger kholein. Payment mila ya udhari jodi ka hisab rakhein, bina koi online payment liye.',image:socialImage});}
export default function Udhari(){return <main className="screen-enter"><AppHeader title="Udhari Data" subtitle="Bharose ka hisab, bilkul saaf"/><CustomerList udhari/></main>}
