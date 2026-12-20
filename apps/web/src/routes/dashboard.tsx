import { useState } from 'react';
import { useLiveNow } from '@/hooks/use-live-now';
import type { Route } from './+types/dashboard';
import { seo } from '@/lib/seo';
import { socialImage } from '@/lib/hisab';
import { dashboardStats,periods } from '@/lib/dashboard';
import { useStore } from '@/components/store-provider';
import { AppHeader } from '@/components/app-header';
import { SalesSummary } from '@/components/dashboard/sales-summary';
import { DashboardActions } from '@/components/dashboard/dashboard-actions';
import { PaymentBreakdown } from '@/components/dashboard/payment-breakdown';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Dashboard — Hisab Kitab',description:'Sale, profit, galla aur udhari ka poora hisab dekhein. Today, Yesterday, 7 Days, Month ya Year chunein aur apni dukaan ki bikri samjhein.',image:socialImage});}
export function loader(){return {now:new Date().toISOString()};}
export default function Dashboard({loaderData}:Route.ComponentProps){const [period,setPeriod]=useState('Today');const {data}=useStore();const now=useLiveNow(loaderData.now);const stats=dashboardStats(data,period,now);return <main className="screen-enter"><AppHeader title="Dashboard" subtitle="Dukaan ka poora hisab"/><div className="page-content"><DashboardActions/><div className="mb-4 flex gap-2 overflow-x-auto pb-1">{periods.map(p=><button key={p} className={`chip shrink-0 ${p===period?'selected':''}`} onClick={()=>setPeriod(p)} aria-pressed={p===period}>{p}</button>)}</div><SalesSummary stats={stats}/><PaymentBreakdown stats={stats}/></div></main>}
