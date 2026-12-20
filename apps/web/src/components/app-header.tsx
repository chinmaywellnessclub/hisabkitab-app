import { ArrowLeft } from 'lucide-react';
import { SettingsMenu } from '@/components/settings/settings-menu';
import { Link } from 'react-router';
export function AppHeader({title,subtitle,back='/'}:{title:string;subtitle?:string;back?:string}) {
 return <header className="green-bg relative overflow-hidden rounded-b-[30px] px-5 pb-7 pt-7 text-white"><div className="header-circle"/><div className="relative flex items-center gap-3"><Link to={back} className="flex h-11 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10" aria-label="Wapas"><ArrowLeft size={22} strokeWidth={1.75}/></Link><div className="flex-1"><h1 className="text-xl font-bold">{title}</h1>{subtitle&&<p className="mt-1 text-sm text-white/75">{subtitle}</p>}</div><SettingsMenu/></div></header>;
}
