import {chambers,necks,references} from './depth-atlas';
import type {Relation,RelationKind} from './atlas-relations';
import {pair} from './atlas-relations';
// Selected neck and reference path endpoints in atlas order.
const neckPairs=[['early','strata'],['strata','dec-fork'],['strata','silk'],['silk','loam'],['loam','section'],['section','understory'],['understory','hanji'],['hanji','hanji-fork'],['hanji','verso'],['verso','oneiric'],['oneiric','afterimage']];
const refPairs:[string,string,RelationKind][]=[['origin2023','push','theme'],['push','early','theme'],['early','neon-history','theme'],['preserved','strata','theme'],['studio-ecdysis','loam','documented'],['studio-ink-pool','hanji','theme'],['early','birth','observation']];
export const existingRelations=[
 ...necks.map((e,i)=>({from:neckPairs[i][0],to:neckPairs[i][1],kind:'archive' as const,d:e.d,geometry:'existing-neck'})),
 ...references.map((e,i)=>({from:refPairs[i][0],to:refPairs[i][1],kind:refPairs[i][2],d:e.d,geometry:'existing-reference'}))
];
 // A few long recurring questions use the available corridors rather than
 // passing through a third chamber. Other transient connections use a modest
 // deterministic arc, clipped by the actual aperture and caption mask.
 const corridor:Record<string,string>={
  [pair('strata','studio-living')]:'M 689 929 C 639 1110 571 1177 569 1435 C 570 1534 523 1571 420 1598 C 332 1636 332 1761 333 1857 C 333 1912 416 1942 415 2012 Q 415 2063 244 2085',
  [pair('strata','studio-ink-pool')]:'M 689 929 C 488 984 461 1088 30 1090 L 30 2347 Q 30 2395 214 2397',
  [pair('strata','neon-history')]:'M 689 929 C 850 875 868 762 868 653 C 868 552 861 473 868 420 C 920 373 1022 339 1217 293',
  [pair('studio-ecdysis','studio-object')]:'M 179 1806 C 275 1836 329 1854 330 1889 C 345 1900 423 1878 421 1924 C 420 2010 417 2094 540 2145',
  [pair('hanji','oneiric')]:'M 935 1998 C 811 2111 704 2179 711 2308 C 716 2430 704 2520 695 2710',
  [pair('hanji','afterimage')]:'M 935 1998 C 1042 2135 1048 2221 1047 2336 C 1048 2477 1042 2543 1193 2778'
 };
export function activePath(relation:Relation){
 const exact=existingRelations.find(e=>e.kind===relation.kind&&pair(e.from,e.to)===pair(relation.from,relation.to))
  ??(relation.sharedQuestion?existingRelations.find(e=>pair(e.from,e.to)===pair(relation.from,relation.to)):undefined);
 if(exact)return {...relation,d:exact.d,geometry:exact.geometry};
 const custom=corridor[pair(relation.from,relation.to)];if(custom)return {...relation,d:custom,geometry:'active-only'};
 const a=chambers.find(r=>r.id===relation.from)!,b=chambers.find(r=>r.id===relation.to)!;
 const x=a.x+a.w/2,y=a.y+a.h/2,X=b.x+b.w/2,Y=b.y+b.h/2,dx=X-x,dy=Y-y,len=Math.hypot(dx,dy)||1,bend=Math.min(85,len*.13),sign=relation.from<relation.to?1:-1;
 const nx=-dy/len*bend*sign,ny=dx/len*bend*sign;
 return {...relation,d:'M '+x+' '+y+' C '+(x+dx*.33+nx)+' '+(y+dy*.33+ny)+' '+(x+dx*.67+nx)+' '+(y+dy*.67+ny)+' '+X+' '+Y,geometry:'active-only'};
}
