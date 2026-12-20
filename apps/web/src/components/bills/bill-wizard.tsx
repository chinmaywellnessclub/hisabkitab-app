import { useState } from 'react';
import { WizardHeader } from '@/components/bills/wizard-header';
import { CustomerStep } from '@/components/bills/customer-step';
import { ProductsStep } from '@/components/bills/products-step';
import { ReviewStep } from '@/components/bills/review-step';
import { PaymentStep } from '@/components/bills/payment-step';
import { QuickAddSheet } from '@/components/bills/quick-add-sheet';
import { useStore } from '@/components/store-provider';
import { draftItems, type Discount } from '@/lib/bill-draft';
export function BillWizard() {
 const {data,loading,error}=useStore();const [step,setStep]=useState(0);const [customer,setCustomer]=useState<string|null>(null);const [quantities,setQuantities]=useState<Record<string,number>>({});const [rates,setRates]=useState<Record<string,number>>({});const [discount,setDiscount]=useState<Discount>({type:'₹',value:0});const [sheet,setSheet]=useState<'customer'|'product'|null>(null);const [toast,setToast]=useState(0);
 const items=draftItems(data,quantities,rates);const name=data.customers.find(c=>c.id===customer)?.name||'Walk-in';
 function select(id:string|null){setCustomer(id);setStep(1);}
 function quantity(id:string,value:number){setQuantities(current=>({...current,[id]:value}));}
 function stock(){setToast(current=>current+1);}
 return <><WizardHeader step={step} customer={name} onBack={()=>setStep(s=>Math.max(0,s-1))} onStep={setStep} onAdd={()=>setSheet('product')}/>{loading?<div className="page-content text-center text-muted-foreground">Data load ho raha hai...</div>:<div key={step} className="screen-enter">{step===0?<CustomerStep onSelect={select} onAdd={()=>setSheet('customer')}/>:step===1?<ProductsStep customerId={customer} quantities={quantities} rates={rates} onChange={quantity} onNext={()=>setStep(2)} onCustomer={()=>setStep(0)} onStock={stock}/>:step===2?<ReviewStep customerId={customer} items={items} discount={discount} onDiscount={setDiscount} onQuantity={quantity} onRate={(id,value)=>setRates(current=>({...current,[id]:value}))} onProducts={()=>setStep(1)} onCustomer={()=>setStep(0)} onNext={()=>setStep(3)} onStock={stock}/>:<PaymentStep customerId={customer} items={items} discount={discount}/>}</div>}{error&&<p role="alert" className="page-content text-destructive text-xs">{error}</p>}{sheet&&<QuickAddSheet key={sheet} kind={sheet} onClose={()=>setSheet(null)} onCustomer={select}/>} {toast>0&&<div key={toast} role="status" className="stock-toast" onAnimationEnd={()=>setToast(0)}>Stock khatam</div>}</>;
}
