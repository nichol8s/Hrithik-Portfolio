"use client";
import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import { media } from "@/data/media";
/** One photographic subject moves between two measured editorial compositions. */
export function CreatorNarrative({children}:{children:ReactNode}) {
 const root=useRef<HTMLDivElement>(null), portrait=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const host=root.current,subject=portrait.current;if(!host||!subject)return;
  let frame=0;
  const sync=()=>{
   const a=document.getElementById('hero-subject'),b=document.getElementById('about-subject');if(!a||!b)return;
   const ar=a.getBoundingClientRect(),br=b.getBoundingClientRect(),rr=host.getBoundingClientRect();
   const about=document.getElementById('about')!.getBoundingClientRect();
   const raw=Math.max(0,Math.min(1,(innerHeight-about.top)/(innerHeight*.85)));
   const t=document.documentElement.dataset.motion!=="reduced"?raw*raw*(3-2*raw):raw>0.5?1:0;
   subject.style.left=`${ar.left-rr.left+(br.left-ar.left)*t}px`;
   subject.style.top=`${ar.top-rr.top+(br.top-ar.top)*t}px`;
   subject.style.width=`${ar.width+(br.width-ar.width)*t}px`;
   subject.style.height=`${ar.height+(br.height-ar.height)*t}px`;
   subject.style.setProperty('--portrait-mono',String(t));
   // Keep reading type out of the moving subject's face; form About after the subject lands.
   host.style.setProperty('--about-title-opacity',String(Math.max(0,Math.min(1,(t-.9)/.1))));
   host.style.setProperty('--hero-support-opacity',String(Math.max(0,1-t*12)));
  };
  const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(sync);};
  const pointer=(e:PointerEvent)=>{if(!matchMedia("(pointer:fine)").matches||document.documentElement.dataset.motion==="reduced"||document.documentElement.dataset.intro)return;subject.style.setProperty('--pointer-x',((e.clientX/innerWidth-.5)*6)+'px');subject.style.setProperty('--pointer-y',((e.clientY/innerHeight-.5)*4)+'px');};
  window.addEventListener('pointermove',pointer,{passive:true});
  sync();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);window.addEventListener('fv-intro-complete',update);window.addEventListener('fv-motion-change',update);
  return()=>{window.removeEventListener("pointermove",pointer);cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);window.removeEventListener('fv-intro-complete',update);window.removeEventListener('fv-motion-change',update);};
 },[]);
 return <div ref={root} className="creator-story">{children}<div ref={portrait} className="creator-portrait"><div className="portrait-motion">{media.portrait&&<Image src={media.portrait.src} alt={media.portrait.alt} fill priority unoptimized sizes="(max-width: 767px) 110vw, 62vw" className="real-cutout" />}</div></div></div>;
}
