"use client";
import {useEffect} from "react";
import {gsap} from "gsap";
/** Brief, one-shot type masks; the server-rendered page is readable without this enhancement. */
export function EditorialMotion(){
 useEffect(()=>{
  let observer:IntersectionObserver|null=null;
  let context:gsap.Context|null=null;
  const setup=()=>{
   observer?.disconnect();context?.revert();
   if(document.documentElement.dataset.motion==="reduced"||(!document.documentElement.dataset.motion&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;
   context=gsap.context(()=>{
    observer=new IntersectionObserver(entries=>{
     for(const entry of entries)if(entry.isIntersecting){
      const el=entry.target;observer?.unobserve(el);
      const r=el.getBoundingClientRect();if(r.top<80)continue;
      context?.add(()=>{if(el.classList.contains("about-portrait")){gsap.fromTo(el,{filter:"blur(7px)",scale:.975},{filter:"blur(0px)",scale:1,duration:1,ease:"power2.out",clearProps:"all"});return;}gsap.fromTo(el,{clipPath:"inset(0 0 100% 0)",y:20},{clipPath:"inset(0 0 0% 0)",y:0,duration:.85,ease:"power3.out",clearProps:"all"});});
     }
    },{threshold:.2});
    document.querySelectorAll(".about-portrait,.about-title > span,.archive-heading>h2,.index-heading>h2,.published-heading>h2,.creative-practice h2,.final-frame h2").forEach(el=>observer?.observe(el));
   });
  };
  setup();window.addEventListener("fv-motion-change",setup);
  return()=>{observer?.disconnect();context?.revert();window.removeEventListener("fv-motion-change",setup);};
 },[]);
 return null;
}
