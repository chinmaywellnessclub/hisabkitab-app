import type { Route } from './+types/backup';
import { seo } from '@/lib/seo';
import { socialImage } from '@/lib/hisab';
import { AppHeader } from '@/components/app-header';
import { BackupPanel } from '@/components/backup/backup-panel';
export function meta({matches,location}:Route.MetaArgs){return seo({matches,location},{title:'Backup — Hisab Kitab',description:'Shop ke products, customers, bills aur ledger ka JSON backup download karein. Bills ka CSV record nikalein aur apna private data safe rakhein.',image:socialImage});}
export default function Backup(){return <main className="screen-enter"><AppHeader title="Backup" subtitle="Aapka hisab, hamesha saath"/><BackupPanel/></main>}
