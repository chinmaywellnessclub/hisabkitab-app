import type { Route } from './+types/customers';
import { seo } from '@/lib/seo';
import { socialImage } from '@/lib/hisab';
import { AppHeader } from '@/components/app-header';
import { CustomerList } from '@/components/customers/customer-list';
import { useStore } from '@/components/store-provider';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Customers — Hisab Kitab',description:'Customers ka naam, udhari aur bills dekhein. Apni dukaan mein naye customers jodein aur har customer ka hisab aasaani se sambhalein.',image:socialImage});}
export default function Customers(){const {data}=useStore();return <main className="screen-enter"><AppHeader title="Customers" subtitle={`${data.customers.length} customers`}/><CustomerList/></main>}
