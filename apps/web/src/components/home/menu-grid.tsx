import { NotebookPen, ChartNoAxesCombined, List, UserRoundPlus, PackagePlus, Blocks, UsersRound, Store, Download, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
export function MenuGrid(){return <section className="mx-5 mt-6"><div className="mb-3 flex items-center justify-between"><h2 className="section-label">MENU</h2><span className="text-[10px] text-[#AAB3AE]">Sab kuch, ek jagah</span></div><div className="grid grid-cols-3 gap-3">{[
 {label:'Udhari Data',path:'/udhari',Icon:NotebookPen,color:'red'},
 {label:'Dashboard',path:'/dashboard',Icon:ChartNoAxesCombined,color:'blue'},
 {label:'All Bills',path:'/bills',Icon:List,color:'purple'},
 {label:'Add Customer',path:'/add-customer',Icon:UserRoundPlus,color:'green'},
 {label:'Add Product',path:'/add-product',Icon:PackagePlus,color:'orange'},
 {label:'Manage Products',path:'/products',Icon:Blocks,color:'orange'},
 {label:'Customers',path:'/customers',Icon:UsersRound,color:'green'},
 {label:'Shop / Payment',path:'/settings',Icon:Store,color:'blue'},
 {label:'Backup',path:'/backup',Icon:Download,color:'purple'}
 ].map(({label,path,Icon,color})=><Link key={label} to={path} className="panel flex min-h-[119px] flex-col items-center justify-center gap-2.5 px-1 py-4"><span className={`icon-chip ${color}`}><Icon size={26} strokeWidth={1.75}/></span><span className="text-center text-[11px] font-semibold leading-4">{label}</span></Link>)}</div><Link to="/products?filter=low" className="mt-4 flex items-center gap-2 rounded-xl border border-[#EDDFCB] bg-[#FFFAF1] px-3 py-2 text-[10px] text-[#8A5A12]"><span className="h-1.5 w-1.5 rounded-full bg-[#E4941B]"/><span className="flex-1">Stock pe nazar rakhein, bikri chalti rahe</span><ChevronRight size={14}/></Link></section>}
