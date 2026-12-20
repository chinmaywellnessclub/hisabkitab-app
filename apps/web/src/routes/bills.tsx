import type { Route } from './+types/bills';
import { seo } from '@/lib/seo';
import { socialImage } from '@/lib/hisab';
import { AppHeader } from '@/components/app-header';
import { AllBills } from '@/components/bills/all-bills';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'All Bills — Hisab Kitab',description:'Dukaan ke saare bills dekhein aur Cash, Card, UPI ya Udhari se filter karein. Bill ka record kholein, print karein ya download karein.',image:socialImage});}
export function loader(){return {now:new Date().toISOString()};}
export default function Bills({loaderData}:Route.ComponentProps){return <main className="screen-enter"><AppHeader title="All Bills" subtitle="Har bill ka pakka hisab"/><AllBills now={loaderData.now}/></main>}
