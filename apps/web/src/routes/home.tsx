import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { socialImage } from '@/lib/hisab';
import { ShopHeader } from '@/components/home/shop-header';
import { TodayStats } from '@/components/home/today-stats';
import { QuickActions } from '@/components/home/quick-actions';
import { MenuGrid } from '@/components/home/menu-grid';
import { RecentBills } from '@/components/home/recent-bills';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Hisab Kitab — Dukaan ka hisab, aasaan',description:'Apni kirana dukaan ki sale, stock aur udhari ek jagah dekhein. Hisab Kitab mein bills ka hisab rakhein, customers jodein aur galla sambhalein.',image:socialImage,jsonLd:[{'@context':'https://schema.org','@type':'WebSite',name:'Hisab Kitab'},{'@context':'https://schema.org','@type':'Organization',name:'Hisab Kitab'}]});}
export function loader(){const now=new Date();const hour=Number(new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',hourCycle:'h23'}).format(now));return {today:new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(now),dateLabel:new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',day:'2-digit',month:'short',year:'numeric'}).format(now).toUpperCase(),greeting:hour<12?'Suprabhat 🙏':hour<17?'Shubh Dopahar 🙏':'Shubh Sandhya 🙏'};}
export default function Home({loaderData}:Route.ComponentProps){return <main className="screen-enter"><ShopHeader greeting={loaderData.greeting}/><TodayStats today={loaderData.today} dateLabel={loaderData.dateLabel}/><QuickActions/><MenuGrid/><RecentBills today={loaderData.today}/></main>}
