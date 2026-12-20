import { Outlet } from 'react-router';
import { useStore } from '@/components/store-provider';
import { Onboarding } from '@/components/auth/onboarding';
import { BottomNav } from '@/components/bottom-nav';
import { StoreStatus } from '@/components/store-status';
import { SuccessNotice } from '@/components/success-notice';
export function AppContent(){const {data,needsOnboarding,loading,demo,error}=useStore();return <div className="app-shell"><StoreStatus/>{!demo&&((loading&&!needsOnboarding&&!data.shop.id)||error)?<div className="page-content pt-24 text-center text-sm text-muted-foreground">{error?'Dukaan ka data abhi available nahi hai. Upar retry karein.':'Apni dukaan load ho rahi hai...'}</div>:needsOnboarding?<Onboarding/>:<><Outlet/><BottomNav/></>}<SuccessNotice/></div>;}
