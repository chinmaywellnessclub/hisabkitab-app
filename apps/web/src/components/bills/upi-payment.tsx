import qrcode from 'qrcode-generator';
import { Link } from 'react-router';
import { useStore } from '@/components/store-provider';
import { money } from '@/lib/hisab';
export function UpiPayment({total,billNo}:{total:number;billNo:string}) {
 const {data}=useStore();if(!data.shop.upi_id.trim())return <div className="panel p-6 text-center"><p className="text-sm font-bold mb-3">UPI ID abhi saved nahi hai</p><Link className="text-primary text-xs underline" to="/settings">Shop / Payment me UPI ID jodein</Link><p className="text-xs text-muted-foreground mt-3">Ya payment ka doosra tarika chunein.</p></div>;
 const params=new URLSearchParams({pa:data.shop.upi_id,pn:data.shop.upi_name||data.shop.name,am:total.toFixed(2),cu:'INR',tn:billNo});const uri='upi://pay?'+params.toString();const qr=qrcode(0,'M');qr.addData(uri);qr.make();const size=qr.getModuleCount();
 return <div className="panel p-5 text-center"><b className="number text-2xl text-primary">{money(total)}</b><div className="merchant-qr"><svg viewBox={`-4 -4 ${size+8} ${size+8}`} role="img" aria-label={`Merchant QR, ${money(total)}, ${data.shop.upi_name||data.shop.name}`} shapeRendering="crispEdges"><rect x="-4" y="-4" width={size+8} height={size+8} fill="white"/>{Array.from({length:size},(_,row)=>Array.from({length:size},(_,col)=>qr.isDark(row,col)?<rect key={`${row}-${col}`} x={col} y={row} width="1" height="1" fill="#15281f"/>:null))}</svg><span className="qr-scan-line"/></div><b className="text-xs text-primary">Merchant QR</b><p className="text-[10px] text-muted-foreground mt-2">{data.shop.upi_name||data.shop.name} · {data.shop.upi_id}</p><p className="text-[10px] text-muted-foreground mt-2">Yeh merchant QR hai. App payment process ya verify nahi karta.</p></div>;
}
