import { useEffect, useRef, useState } from 'react';
import { money } from '@/lib/hisab';
export function Amount({value,className='',currency=true}:{value:number;className?:string;currency?:boolean}){
 const [shown,setShown]=useState(value);const previous=useRef(value);
 useEffect(()=>{const from=previous.current;previous.current=value;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setShown(value);return;}let frame=0;const start=performance.now();const tick=(now:number)=>{const progress=Math.min((now-start)/300,1);setShown(from+(value-from)*(1-Math.pow(1-progress,3)));if(progress<1)frame=requestAnimationFrame(tick);};frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame);},[value]);
 return <span className={`number ${className}`}>{currency?money(Math.round(shown*100)/100):Math.round(shown)}</span>;
}
