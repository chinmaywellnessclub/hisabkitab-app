import type { Route } from './+types/login';
import { seo } from '@/lib/seo';
import { socialImage } from '@/lib/hisab';
import { AppHeader } from '@/components/app-header';
import { LoginForm } from '@/components/auth/login-form';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Apna account — Hisab Kitab',description:'Apni dukaan ke hisab ko private database mein save karne ke liye login karein ya account banayein. Bills aur stock sab ek jagah rakhein.',image:socialImage,noindex:true});}
export default function Login(){return <main className="screen-enter"><AppHeader title="Hisab Kitab" subtitle="Aapki dukaan, aapka hisab"/><LoginForm/></main>}
