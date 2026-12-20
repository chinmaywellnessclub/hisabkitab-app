import type { Route } from './+types/products';
import { seo } from '@/lib/seo';
import { socialImage } from '@/lib/hisab';
import { AppHeader } from '@/components/app-header';
import { ProductList } from '@/components/products/product-list';
import { useStore } from '@/components/store-provider';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Manage Products — Hisab Kitab',description:'Products khojein, low stock dekhein aur naya stock jodein. Bechne aur kharid ke rate ke saath apni dukaan ka saman ek jagah sambhalein.',image:socialImage});}
export default function Products(){const {data}=useStore();return <main className="screen-enter"><AppHeader title="Manage Products" subtitle={`${data.products.length} products`}/><ProductList/></main>}
