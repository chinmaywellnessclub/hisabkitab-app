import type { Route } from './+types/settings';
import { seo } from '@/lib/seo';
import { socialImage } from '@/lib/hisab';
import { AppHeader } from '@/components/app-header';
import { ShopForm } from '@/components/settings/shop-form';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Shop / Payment — Hisab Kitab',description:'Dukaan ka naam, pata, owner ka phone aur UPI details save karein. Apne account aur private shop data ka hisab yahan se sambhalein.',image:socialImage});}
export default function Settings(){return <main className="screen-enter"><AppHeader title="Shop / Payment" subtitle="Apni dukaan ki details"/><ShopForm/></main>}
