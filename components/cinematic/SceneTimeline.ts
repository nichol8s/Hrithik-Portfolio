export type ChapterAct="intro"|"hero"|"focus"|"about"|"craft"|"process"|"capture"|"develop"|"contact"|"hidden"|"lens-handoff";
export type SharedSceneState={
 act:ChapterAct;introProgress:number;chapterProgress:number;lensProgress:number;craftProgress:number;craftAccent:string;craftIndex:number;contactProgress:number;active:boolean;reduced:boolean;
 homeDock?:{x:number;y:number;width:number;height:number};
 dock?:{x:number;y:number;width:number;height:number};
};
export type CameraPose={x:number;y:number;rx:number;ry:number;rz:number;dist:number;scale:number;explode:number;focusTurn:number;aperture:number;rimHex:string;keyIntensity:number};
const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const ease=(n:number)=>{const t=clamp(n);return t*t*(3-2*t);};
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
export function resolveCameraPose(state:SharedSceneState,mobile:boolean,tablet:boolean):CameraPose{
 const hero:CameraPose={x:mobile?0:1.5,y:mobile?-1.2:0,rx:.08,ry:-.62,rz:-.025,dist:mobile?14:tablet?13:10.5,scale:1,explode:0,focusTurn:0,aperture:1,rimHex:"#e8a54b",keyIntensity:3};
 if(state.act==="intro"){
  const p=state.introProgress;
  const assemble=ease((p-.12)/.22),face=ease((p-.3)/.22),exposure=ease((p-.49)/.1),settle=ease((p-.72)/.28);
  const close=Math.sin(clamp((p-.32)/.25)*Math.PI);
  return {...hero,x:mix(0,hero.x,settle),y:mix(0,hero.y,settle),ry:mix(mix(-.8,0,face),hero.ry,settle),rx:mix(.12,.02,face),rz:mix(0,hero.rz,settle),
   dist:mix(mix(mobile?22:14,3.05,exposure),hero.dist,settle),scale:1,
   explode:(1-assemble)*.95,focusTurn:face*2.4,aperture:1-close*.63,
   keyIntensity:.25+ease(p/.22)*2.9};
 }
 if(state.act==="focus"||state.act==="lens-handoff"){
  const p=state.lensProgress,turn=ease(p/.5),push=ease((p-.25)/.65);
  return {...hero,x:hero.x*(1-turn),y:hero.y*(1-turn),ry:hero.ry*(1-turn),rx:.08*(1-turn),rz:0,
   dist:mix(hero.dist,2.8,push),explode:0,focusTurn:p*3.1,aperture:1-Math.sin(p*Math.PI)*.42,keyIntensity:3.3};
 }
 const p=state.reduced?.5:state.chapterProgress;
 if(state.act==="craft")return {...hero,dist:15,ry:-.62-p*.22,rx:.13,rz:-.03,explode:state.reduced?.5:mix(.08,1.02,ease(p)),focusTurn:p*2,aperture:.9,rimHex:state.craftAccent};
 if(state.act==="process")return {...hero,dist:14,ry:mix(-.84,.22,ease(p)),rx:.18,explode:state.reduced?.4:mix(1.02,.32,ease(p)),focusTurn:2+p*2.4,aperture:.65,rimHex:"#bfff2e",keyIntensity:2.5};
 if(state.act==="capture")return {...hero,dist:13,ry:mix(.22,-.1,ease(p)),explode:mix(.32,.05,ease(p)),focusTurn:4.4+p,aperture:mix(.65,1,p),rimHex:"#568f91"};
 if(state.act==="contact")return {...hero,dist:14,ry:mix(-.3,-.64,ease(p)),rx:.1,explode:state.reduced?0:(1-ease(p))*.65,focusTurn:1-p,aperture:1,rimHex:"#d76c42",keyIntensity:2.8};
 return hero;
}
