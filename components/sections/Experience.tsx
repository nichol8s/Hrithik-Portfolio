"use client";
import Link from "next/link";
import Image from "next/image";
import {meta} from "@/data/experience";
import {media} from "@/data/media";
export function Experience(){
 return <section id="craft" className="experience-archive camera-craft" data-nav-theme="dark"><div className="wrap craft-stage-layout">
  <div className="craft-camera-column"><p className="editorial-label">03 / Deconstruct</p><h2>Inside<br/>the craft<span>.</span></h2><div id="craft-camera-dock" className="craft-camera-dock" aria-label="Exploded camera assemblies"/><p className="mechanical-caption">A story has many moving parts.<br/>The craft is making them work together.</p></div>
  <div className="craft-reading"><p className="editorial-label">Professional practice / Through Meta Clutch</p><h3 className="agency-title">{meta.title}<span>.</span></h3><p className="archive-role">{meta.role}</p><p>{meta.overview}</p><p className="archive-context">{meta.context}</p>
   <div className="brand-archive">{meta.brandDetails.map((brand,i)=>{const key=brand.name.toLowerCase().replaceAll(" ","-"),image=media.metaByBrand[key]?.[0];return <details name="agency-brands" className="brand-record" key={brand.name} open={i===1} onToggle={e=>{if(e.currentTarget.open)window.dispatchEvent(new CustomEvent("fv-brand-accent",{detail:{index:i,accent:i%2?"#d76c42":"#e8a54b"}}));}}><summary><small>0{i+1}</small><h4>{brand.name}</h4><span aria-hidden>+</span></summary><div className="brand-contribution">{image?.kind==="image"&&<Image src={image.src} alt={image.alt} width={600} height={400}/>}<ul>{brand.focus.map(f=><li key={f}>{f}</li>)}</ul>{brand.metrics&&<div className="archive-output"><p>{brand.metrics.label}</p><strong>{brand.metrics.items.join(" / ")}</strong><small>Production output, not reach or sales.</small></div>}</div></details>;})}</div>
   <Link href={`/work/${meta.slug}`} className="line-action">Explore the complete experience ↗</Link>
  </div>
 </div></section>;
}
