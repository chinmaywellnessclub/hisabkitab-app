import type { Route } from './+types/add-product';
import { seo } from '@/lib/seo';
import { socialImage } from '@/lib/hisab';
import { AppHeader } from '@/components/app-header';
import { ProductForm } from '@/components/products/product-form';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Add Product — Hisab Kitab',description:'Naya product jodein. Bechne ka rate, kharid rate, stock aur low stock alert set karein, phir apne saman ki image aur card color chunein.',image:socialImage});}
export default function AddProduct(){return <main className="screen-enter"><AppHeader title="Add Product" subtitle="Dukaan mein naya saman jodein" back="/products"/><ProductForm/></main>}
