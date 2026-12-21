import { useRef, useState } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { ArrowRight, Menu, Sun, X } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import BrandMark from '@/components/site/BrandMark';
import ThemeToggle from '@/components/site/ThemeToggle';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

const links = [['Home','/'], ['Qualifications','/qualifications'], ['How it works','/how-it-works'], ['For schools','/for-schools'], ['About','/info/about']];
export function Wordmark({ tone }) { return <BrandMark tone={tone} />; }

export default function SiteHeader() {
  const [open,setOpen] = useState(false);
  const toggle = useRef(null);
  const { pathname } = useLocation();
  const {isAuthenticated,isLoadingAuth} = useAuth();
  const close = () => setOpen(false);
  return <header className="sticky top-0 z-40 border-b bg-card" onKeyDown={e=>{if(open && e.key==='Escape'){close();toggle.current.focus();}}}>
    <div className="stage flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
      <div onClick={close}><Wordmark /></div>
      <button ref={toggle} type="button" aria-controls="public-menu" aria-expanded={open} aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)} className="grid size-11 place-items-center lg:hidden">{open?<X/>:<Menu/>}</button>
      <div id="public-menu" className={`${open?'flex':'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] flex-col gap-5 overflow-y-auto border-y bg-card p-5 lg:static lg:flex lg:flex-1 lg:flex-row lg:items-center lg:justify-between lg:overflow-visible lg:border-0 lg:p-0`}>
        <nav aria-label="Main" className="flex flex-col gap-1 lg:mx-auto lg:flex-row lg:gap-5 xl:gap-9">
          {links.map(([label,to])=>{
            const active=pathname===to || (to==='/qualifications' && pathname.startsWith('/qualifications/'));
            return <Link key={to} to={to} onClick={close} className={`border-b-[3px] py-2.5 text-[.94rem] font-medium hover:border-support ${active?'border-primary':'border-transparent'}`}>{label}</Link>;
          })}
        </nav>
        <div className="flex flex-wrap items-center gap-4 lg:gap-5">
          <Popover><PopoverTrigger aria-label="Appearance and contrast" className="grid size-10 place-items-center rounded-full hover:bg-secondary"><Sun size={20}/></PopoverTrigger><PopoverContent className="w-fit p-2"><ThemeToggle /></PopoverContent></Popover>
          {isLoadingAuth ? <div className="h-11 w-36"/> : <>
            {!isAuthenticated && <Link to="/login" onClick={close} className="py-2 text-sm font-semibold hover:underline">Log in</Link>}
            <Link to={isAuthenticated?'/dashboard':'/register'} onClick={close} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:brightness-105">{isAuthenticated?'Dashboard':'Get started'} <ArrowRight size={17}/></Link>
          </>}
        </div>
      </div>
    </div>
  </header>;
}