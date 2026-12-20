import { Package } from 'lucide-react';
import type { Product } from '@/lib/hisab';
export function ProductTile({product}:{product:Pick<Product,'name'|'bg_color'|'emoji_image'>}){return <span className="icon-chip relative overflow-hidden" style={{background:product.bg_color}}><Package size={26} className="absolute opacity-15"/><img src={product.emoji_image} alt={product.name} width={48} height={48} className="relative h-12 w-12 object-contain" loading="lazy" onError={e=>{e.currentTarget.style.visibility='hidden';}}/></span>}
