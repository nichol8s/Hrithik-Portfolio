"use client";
import {useEffect,useState} from "react";
export function MotionPreference(){
 const [reduced,setReduced]=useState(false);
 useEffect(()=>{
  const mq=matchMedia("(prefers-reduced-motion: reduce)");
  const sync=()=>{let saved=null;try{saved=localStorage.getItem("fv-motion");}catch{}const value=saved?saved==="reduced":mq.matches;setReduced(value);document.documentElement.dataset.motion=value?"reduced":"full";};
  sync();mq.addEventListener("change",sync);addEventListener("fv-motion-change",sync);
  return()=>{mq.removeEventListener("change",sync);removeEventListener("fv-motion-change",sync);};
 },[]);
 return <button type="button" className="motion-preference" aria-label={`Motion preference: ${reduced?"reduced":"full"}. Switch to ${reduced?"full":"reduced"} motion`} onClick={()=>{const next=!reduced;try{localStorage.setItem("fv-motion",next?"reduced":"full");}catch{}setReduced(next);document.documentElement.dataset.motion=next?"reduced":"full";dispatchEvent(new Event("fv-motion-change"));if(!next)dispatchEvent(new Event("fv-replay-intro"));}}>{reduced?"Reduced motion · Enable cinematic":"Full motion · Reduce motion"} <span aria-hidden>↔</span></button>;
}
