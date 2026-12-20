import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { pocketbaseClient as pb } from '@/lib/pocketbase-client';
import { useAuth } from '@/hooks/use-auth';
import { freshDemo } from '@/data/demo';
import type { StoreData, Product, Customer, Bill, Ledger, Shop } from '@/lib/hisab';
export type Change = {collection:'products'|'customers'|'bills'|'ledger'|'shop';action:'create'|'update'|'delete';id?:string;data?:Record<string,unknown>};
type StoreContextType = {data:StoreData;demo:boolean;loading:boolean;needsOnboarding:boolean;error:string;save:(changes:Change[])=>Promise<void>;restore:(backup:StoreData)=>Promise<void>;reload:()=>Promise<void>;notify:(text:string)=>void;notice:string;dismiss:()=>void};
const StoreContext = createContext<StoreContextType|null>(null);
function emptyStore():StoreData{return {shop:{id:'',name:'',address:'',owner_phone:'',upi_id:'',upi_name:'',trial_started_at:'',is_active:false,bill_footer:'Dhanyavaad! Phir padhariye.',low_stock_default:5},products:[],customers:[],bills:[],ledger:[]};}
export function StoreProvider({children}:{children:ReactNode}) {
 const auth=useAuth();const [data,setData]=useState<StoreData>(freshDemo);const [loading,setLoading]=useState(false);const [loadedOwner,setLoadedOwner]=useState('');const [error,setError]=useState('');const [notice,setNotice]=useState('');const revision=useRef(0);const saving=useRef(false);
 async function load(){
  const version=++revision.current;const owner=pb.authStore.record?.id;
  if(!pb.authStore.isValid||!owner){setData(freshDemo());setLoading(false);setLoadedOwner('');setError('');return;}
  setLoading(true);setError('');
  try{const [shops,products,customers,bills,ledger]=await Promise.all(['shop','products','customers','bills','ledger'].map(c=>pb.collection(c).getFullList({requestKey:null})));
   if(version!==revision.current||pb.authStore.record?.id!==owner)return;
   setData({shop:shops[0]?shops[0] as unknown as Shop:emptyStore().shop,products:products as unknown as Product[],customers:customers as unknown as Customer[],bills:bills as unknown as Bill[],ledger:ledger as unknown as Ledger[]});setLoadedOwner(owner);
  }catch{if(version===revision.current)setError('Data load nahi hua. Internet check karke dobara try karein.');}
  finally{if(version===revision.current)setLoading(false);}
 }
 useEffect(()=>{if(!auth.isLoading){setData(auth.isAuthed?emptyStore():freshDemo());setLoadedOwner('');setNotice('');void load();}return ()=>{revision.current++;};},[auth.isLoading,auth.user?.id]);
 async function save(changes:Change[]){
  if(saving.current)throw new Error('Pehla hisab save ho raha hai. Rukiye.');
  setError('');
  if(!pb.authStore.isValid){
   setData(current=>{const next=structuredClone(current);changes.forEach(c=>{const value={...c.data,id:c.id||c.data?.id||crypto.randomUUID()};if(c.collection==='shop'){next.shop={...next.shop,...value} as Shop;return;}const list=next[c.collection] as unknown as Record<string,unknown>[];if(c.action==='create')list.push(value);if(c.action==='update'){const i=list.findIndex(v=>v.id===c.id);if(i>=0)list[i]={...list[i],...c.data};}if(c.action==='delete'){const i=list.findIndex(v=>v.id===c.id);if(i>=0)list.splice(i,1);}});return next;});return;
  }
  saving.current=true;
  try{const batch=pb.createBatch();changes.forEach(c=>{const collection=batch.collection(c.collection);if(c.action==='create')collection.create({...c.data,owner:pb.authStore.record!.id});else if(c.action==='update')collection.update(c.id!,c.data!);else collection.delete(c.id!);});await batch.send();await load();}
  catch{throw new Error('Save nahi hua. Internet check karke dobara try karein.');}finally{saving.current=false;}
 }
 async function restore(backup:StoreData){
  if(saving.current)throw new Error('Pehle chal raha save poora hone dein.');
  if(!pb.authStore.isValid){setData({...structuredClone(backup),shop:{...backup.shop,trial_started_at:data.shop.trial_started_at,is_active:data.shop.is_active}});return;}
  const owner=pb.authStore.record!.id;saving.current=true;
  try{
   const batch=pb.createBatch();const mapping:Record<string,string>={};const newId=()=>crypto.randomUUID().replaceAll('-','').slice(0,15);
   for(const collection of ['ledger','bills','customers','products'] as const){data[collection].forEach(row=>batch.collection(collection).delete(row.id));}
   backup.products.forEach(p=>mapping[p.id]=newId());backup.customers.forEach(c=>mapping[c.id]=newId());
   const {id:_shopId,...shop}=backup.shop;batch.collection('shop').update(data.shop.id,{...shop,trial_started_at:data.shop.trial_started_at,is_active:data.shop.is_active});
   backup.products.forEach(({id,...p})=>batch.collection('products').create({...p,id:mapping[id],owner}));
   backup.customers.forEach(({id,...c})=>batch.collection('customers').create({...c,id:mapping[id],owner}));
   backup.bills.forEach(({id:_id,...b})=>batch.collection('bills').create({...b,id:newId(),owner,customer_id:b.customer_id?mapping[b.customer_id]:'',items:b.items.map(i=>({...i,product_id:mapping[i.product_id]||i.product_id}))}));
   backup.ledger.forEach(({id:_id,...l})=>batch.collection('ledger').create({...l,id:newId(),owner,customer_id:mapping[l.customer_id]}));
   await batch.send();await load();
  }catch{throw new Error('Backup restore nahi hua. Purana data badla nahi gaya. Internet check karein.');}finally{saving.current=false;}
 }
 const ready=auth.isAuthed&&loadedOwner===auth.user?.id;
 return <StoreContext.Provider value={{data:auth.isAuthed&&!ready?emptyStore():!auth.isAuthed&&loadedOwner?freshDemo():data,demo:!auth.isAuthed,loading:auth.isLoading||loading||(auth.isAuthed&&!ready&&!error),needsOnboarding:ready&&!data.shop.id,error,save,restore,reload:load,notify:setNotice,notice,dismiss:()=>setNotice('')}}>{children}</StoreContext.Provider>;
}
export function useStore(){const context=useContext(StoreContext);if(!context)throw new Error('StoreProvider missing');return context;}
