import { useEffect,useState } from 'react';
export function useLiveNow(initial:string){const [now,setNow]=useState(initial);useEffect(()=>{setNow(new Date().toISOString());const timer=setInterval(()=>setNow(new Date().toISOString()),60000);return ()=>clearInterval(timer);},[]);return now;}
