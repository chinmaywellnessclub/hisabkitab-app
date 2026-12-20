import type { StoreData } from '@/lib/hisab';
export const emojiImage = (folder:string,file:string) => `https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/${encodeURIComponent(folder)}/3D/${file}_3d.png`;
export const imageLibrary = [
  emojiImage('Cooked rice','cooked_rice'),emojiImage('Glass of milk','glass_of_milk'),emojiImage('Egg','egg'),emojiImage('Hot beverage','hot_beverage'),emojiImage('Bread','bread'),emojiImage('Butter','butter'),emojiImage('Green apple','green_apple'),emojiImage('Ice','ice')
];
export const pastels = ['#FCEBDD','#E3EEFC','#FCF1D6','#FBE3DF','#FCEFD9','#FCF3C9','#E6F5DC','#F1ECFB'];
export const units = ['KG','Gram','Liter','Dozen','Packet','Pcs','Box'];
export const demoData:StoreData = {
 shop:{id:'demo-shop',name:'Apna Mart',address:'Station Road, Siwan',owner_phone:'',upi_id:'',upi_name:'Apna Mart',trial_started_at:'2026-12-19T00:00:00Z',is_active:false,bill_footer:'Dhanyavaad! Phir padhariye.',low_stock_default:5,last_backup_at:''},
 products:[['Basmati Rice','KG',149,119,32],['Full Cream Milk','Liter',65,52,28],['Farm Eggs','Dozen',88,70,18],['Ground Coffee','Packet',250,200,15],['Brown Bread','Packet',45,36,30],['Butter','Pcs',60,48,12],['Green Apple','KG',180,150,20],['Sugar','KG',46,40,4]].map((p,i)=>({id:`product-${i}`,name:String(p[0]),unit:String(p[1]),sell_price:Number(p[2]),purchase_price:Number(p[3]),stock_qty:Number(p[4]),low_stock_limit:5,bg_color:pastels[i],emoji_image:imageLibrary[i],created_at:'2026-12-19T06:00:00Z'})),
 customers:['Aman Kumar','Deepak Singh','Priya Sharma','Ravi Verma','Neha Gupta','Sanjay Yadav','Pooja Singh','Anil Kumar'].map((name,i)=>({id:`customer-${i}`,name,whatsapp:'',created_at:'2026-12-19T06:00:00Z'})),
 bills:[{total:2490,mode:'Cash',customer:0},{total:3150,mode:'UPI',customer:1},{total:1920,mode:'Cash',customer:null},{total:1780,mode:'Card',customer:2},{total:960,mode:'Udhari',customer:0},{total:2180,mode:'Cash',customer:null}].map((b,i)=>({id:`bill-${i}`,bill_no:`INV-${125+i}`,customer_id:b.customer===null?null:`customer-${b.customer}`,items:[{product_id:'product-0',name:'Kirana saman',unit:'Pcs',qty:1,rate:b.total,purchase_rate:b.total*0.8,amount:b.total}],subtotal:b.total,discount_type:'₹',discount_value:0,total:b.total,payment_mode:b.mode,split:{cash:b.mode==='Cash'?b.total:0,upi:b.mode==='UPI'?b.total:0,card:b.mode==='Card'?b.total:0,udhari:b.mode==='Udhari'?b.total:0},cash_received:b.mode==='Cash'?b.total:0,change_returned:0,profit:b.total*0.2,created_at:`2026-12-19T${String(7+i).padStart(2,'0')}:30:00Z`})),
 ledger:[{id:'ledger-0',customer_id:'customer-0',type:'Bill (Udhari)',amount:960,mode:'Cash',note:'Kirana saman',bill_no:'INV-129',balance_after:960,created_at:'2026-12-19T11:30:00Z'}]
};
export function freshDemo():StoreData { return structuredClone(demoData); }
