import type { Route } from './+types/add-customer';
import { seo } from '@/lib/seo';
import { socialImage } from '@/lib/hisab';
import { AppHeader } from '@/components/app-header';
import { CustomerForm } from '@/components/customers/customer-form';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Add Customer — Hisab Kitab',description:'Customer ka naam aur WhatsApp number jodein, phir unke bills aur udhari ka hisab rakhein. Naye rishton ke saath apni dukaan aage badhayein.',image:socialImage});}
export default function AddCustomer(){return <main className="screen-enter"><AppHeader title="Add Customer" subtitle="Har customer ka alag hisab" back="/customers"/><CustomerForm/></main>}
