"use client";
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
const links=[['Home','/'],['About Us','/about'],['Times Town Infra','/times-town-infra'],['Times Town Enterprises','/times-town-enterprises'],['JD KARO','/jd-karo'],['Contact Us','/contact']];
export default function Shell({children}:{children:React.ReactNode}){
 const path=usePathname(); const [menu,setMenu]=useState(false);
 useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const ctx=gsap.context(()=>{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el=>gsap.from(el,{y:40,opacity:0,duration:.7,scrollTrigger:{trigger:el,start:'top 90%',once:true}}));}});return()=>ctx.revert();},[path]);
 return <><header><Link href="/" aria-label="Times Town home"><img src="/images/times-town-logo.webp" alt="Times Town Private Limited" className="logo"/></Link><nav className={menu?'open':''} aria-label="Main navigation">{links.map(([label,url])=><Link key={url} href={url} aria-current={path===url?'page':undefined} onClick={()=>setMenu(false)}>{label}</Link>)}</nav><Link className="header-cta" href="/contact">Start a conversation ↗</Link><button className="menu" aria-expanded={menu} aria-label={menu?'Close menu':'Open menu'} onClick={()=>setMenu(!menu)}>{menu?'×':'☰'}</button></header>{children}<footer><div className="wrap"><span>© {new Date().getFullYear()} Times Town Private Limited.</span><Link href="/contact">Contact Us ↗</Link></div></footer></>;
}