"use client";
import { useEffect, useRef } from "react";
export function LensBridge(){
 const ref=useRef<HTMLElement>(null);
 useEffect(()=>{
  let frame=0;
  const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
   if(!ref.current)return;const r=ref.current.getBoundingClientRect();const p=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height-innerHeight)));
   ref.current.style.setProperty('--lens-p',String(p));
   ref.current.style.setProperty('--optical-opening',`${Math.max(0,(p-.68)/.32)*150}%`);
  });};update();addEventListener('scroll',update,{passive:true});addEventListener('resize',update);
  return()=>{cancelAnimationFrame(frame);removeEventListener('scroll',update);removeEventListener('resize',update);};
 },[]);
 return <section ref={ref} id="lens-bridge" className="lens-shift" data-nav-theme="dark" aria-label="The Lens Shift"><div className="lens-shift-stage"><div className="lens-shift-heading"><p className="editorial-label">A change in perspective</p><h2>The lens shift<span>.</span></h2><p>Look closer. There is always another story.</p></div><div className="optical-reveal" aria-hidden="true" /><span className="lens-shift-foot">From the person to the practice ↓</span><div className="lens-static" aria-hidden="true">A different perspective.</div></div></section>;
}
