// Curatorial geography, not an absolute timeline. Each chamber's one
// contour remains both its mask and material boundary.
export type AtlasFrame={id:string;canvas?:boolean};
export type AtlasRoom={id:string;family:string;title:string;date:string;note:string;href:string;frame:AtlasFrame;x:number;y:number;w:number;h:number;shape:number;focus?:string};
export const width=1400,height=2910;
export const groups=[
 {id:'origins',title:'Origins',note:'Separate artistic roots'},
 {id:'formation',title:'ANT main',note:'Formation, depth and a persistent world'},
 {id:'material',title:'Material research',note:'Parallel experiments / December'},
 {id:'silk-family',title:'Silk family',note:'Selected archive ancestry and independent expressions'},
 {id:'studio',title:'Open studio',note:'Working and preserved independent studies'}
];
const r=(id:string,family:string,title:string,date:string,note:string,href:string,frame:string,x:number,y:number,w:number,h:number,shape:number,canvas=false,focus?:string):AtlasRoom=>({id,family,title,date,note,href,frame:{id:frame,canvas},x,y,w,h,shape,focus});
export const chambers:AtlasRoom[]=[
 r('origin2023','origins','ANT / 2023','Original art journal','Bodies, boundaries and pushing back.','/ant/origins#process-ant2023','ant2023-final',69,194,236,154,0),
 r('push','origins','Push–Pull','21 Aug 2026 · replay','Dots become articulated bodies.','/ant/origins#process-precursors','push-body',111,484,229,164,5),
 r('early','formation','Contact / Plate','October 2026 · main','A foot leaves a material condition.','/ant/early#process-contact','contact-growth',436,187,410,407,4,true),
 r('birth','formation','First birth','5–6 Oct · state','Recorded Plate state.','/ant/early#process-birth','first-birth',890,520,142,143,2,true),
 r('strata','formation','Depth, memory, other bodies','Oct–Nov 2026 · main','What is buried, what guides, what persists.','/ant/early#process-strata','plate-600',481,767,415,325,1,true,'xMidYMid slice'),
 r('neon-history','material','Fracture–sintering','1 Dec · AIS Neon / replay','What remains when the drive stops?','/ant/research/fracture-sintering','neon-replay-residue',1076,201,282,184,6),
 r('dec-fork','material','Hydrogen','1–2 Dec · research sequence','Acoustic crust → tectonic crust → cleavage.','/ant/research/hydrogen','hydrogen-cleavage',1040,625,327,227,2),
 r('preserved','studio','Preserved studies','Independent studies · Dec','What remains after bodies leave?','/ant/studies#preserved','study-negative',50,878,305,175,7),
 r('silk','silk-family','Silk Forest','12 Dec · selected archive','Routes become resonant threads.','/ant/silk','poster:silk',59,1277,486,264,3),
 r('loam','silk-family','Loam','12 Dec · selected archive','The carrier travels; its root stays.','/ant/loam','poster:loam',596,1342,362,207,5),
 r('section','silk-family','Section','12 Dec · selected archive','A place remains; change what is heard.','/ant/section','poster:section',1081,1190,276,181,8),
 r('studio-ecdysis','studio','Ecdysis / Seam','30 Dec · working','A membrane cracks, leaks and leaves a trace.','/ant/studies#study-ecdysis','studio:ecdysis',52,1729,255,155,0),
 r('studio-saltbridge','studio','Saltbridge','30 Dec · earlier exploration','A bonded path can carry a vibration.','/ant/studies#study-saltbridge','studio-saltbridge',353,1773,236,136,8),
 r('studio-living','studio','Living Canvas','30 Dec · working matrix','Bodies, surfaces and contact make a stroke.','/ant/studies#study-living','studio:living',95,1998,304,173,7),
 r('studio-object','studio','Object Loop','30 Dec · working','Paper, film, joints and scars change each other.','/ant/studies#study-object','studio:object',428,2072,222,147,6),
 r('studio-ink-pool','studio','Ink Pool','30 Dec · completed exp2/3 observations','Wet pigment, paper strain and holes.','/ant/studies#study-ink-pool','study-ink-pool-crossing',52,2302,324,190,3),
 r('understory','silk-family','Understory','13 Dec · selected archive','Moving seeds open temporary routes.','/ant/understory','poster:understory',1055,1560,312,187,1),
 r('hanji','silk-family','Hanji / Aftersoil','15 Dec · selected archive','The earth remembers an interval.','/ant/hanji','poster:hanji',684,1841,501,315,7,false,'xMidYMid slice'),
 r('hanji-fork','silk-family','Other material answers','15 Dec · parallel research','When does a relationship become material?','/ant/studies#parallel-2026','studio:petal',1094,2322,260,166,5),
 r('verso','silk-family','Verso','15 Dec · selected archive','Matter leaves an impression on the other side.','/ant/verso','poster:verso',748,2291,255,257,6,false,'xMidYMax slice'),
 r('oneiric','silk-family','Oneiric study','December · reserved','Observation reserved.','/ant/oneiric','reserved',438,2574,513,273,9),
 r('afterimage','silk-family','While We Were One','27 Dec · selected archive','One body becomes two separate histories.','/ant/afterimage','poster:afterimage',1020,2682,347,193,2)
];
// Explicit caption regions are separate from image bounds. Dates, titles and
// questions occupy deliberate whitespace even on ultrawide viewports.
export const captionRegions:Record<string,{x:number;y:number;w:number}>={
 origin2023:{x:70,y:105,w:305},push:{x:107,y:400,w:255},
 early:{x:439,y:89,w:475},birth:{x:889,y:423,w:146},
 strata:{x:484,y:681,w:393},'neon-history':{x:1068,y:103,w:320},
 'dec-fork':{x:1041,y:531,w:324},preserved:{x:50,y:789,w:312},
 silk:{x:60,y:1174,w:470},loam:{x:597,y:1254,w:362},
 section:{x:1062,y:1099,w:310},'studio-ecdysis':{x:52,y:1641,w:270},'studio-saltbridge':{x:353,y:1685,w:254},'studio-living':{x:95,y:1911,w:311},'studio-object':{x:427,y:1983,w:226},'studio-ink-pool':{x:52,y:2218,w:333},
 understory:{x:1052,y:1473,w:315},hanji:{x:684,y:1749,w:340},
 'hanji-fork':{x:1090,y:2234,w:245},verso:{x:743,y:2189,w:277},
 oneiric:{x:439,y:2447,w:303},afterimage:{x:1018,y:2591,w:350}
};
export const primaryRooms=['early','silk','hanji','oneiric'];
export const fieldLabels=[
 {x:70,y:45,text:'ORIGINS / SEPARATE REPOSITORIES'},
 {x:439,y:36,text:'ANT MAIN / MATERIAL FORMATION'},
 {x:1068,y:45,text:'INDEPENDENT MATERIAL RESEARCH'},
 {x:59,y:1131,text:'SILK FAMILY / SELECTED ARCHIVED LINEAGE'},
 {x:52,y:1600,text:'WORKING DIRECTIONS / DATED SNAPSHOT'}
];
// Verified selected archive ancestry. Necks route around fixed caption
// pockets and begin/end inside the exact apertures.
export const necks=[
 {d:'M 789 551 C 846 604 912 690 854 810',w:38},
 {d:'M 870 897 C 963 922 975 746 1069 746',w:28},
 {d:'M 535 1056 C 558 1117 584 1206 514 1342',w:40},
 {d:'M 521 1418 C 560 1406 562 1440 617 1449',w:37},
 {d:'M 931 1416 C 1017 1389 992 1281 1105 1270',w:32},
 {d:'M 1339 1328 C 1398 1395 1391 1583 1331 1655',w:34},
 {d:'M 1120 1732 C 1158 1774 1104 1797 1108 1875',w:38},
 {d:'M 1157 2096 C 1317 2130 1394 2249 1330 2365',w:25},
 {d:'M 1024 2118 C 1073 2172 1069 2312 981 2400',w:40},
 {d:'M 770 2501 C 705 2526 716 2568 668 2604',w:41},
 {d:'M 923 2731 C 970 2763 992 2774 1041 2780',w:37}
];
export const references=[
 {kind:'concept',d:'M 91 333 C 32 378 33 523 128 564'},
 {kind:'concept',d:'M 320 562 C 385 548 355 412 460 397'},
 {kind:'concept',d:'M 825 327 C 910 300 1012 312 1094 287'},
 {kind:'concept',d:'M 335 957 C 419 963 406 930 507 940'},
 {kind:'concept',d:'M 290 1804 C 324 1788 336 1761 336 1729 C 336 1687 327 1654 340 1620 C 438 1574 538 1584 624 1520'},
 {kind:'concept',d:'M 353 2382 C 468 2346 646 2290 664 2235 C 680 2182 663 2104 713 2049'},
 {kind:'observation',d:'M 830 513 C 862 522 864 574 907 583'}
];

export function contour(r:AtlasRoom,local=false){
 const x=local?0:r.x,y=local?0:r.y,{w,h,shape:s}=r;
 const p=(a:number,b:number)=>(x+a*w).toFixed(2)+' '+(y+b*h).toFixed(2);
 // Unequal chamber profiles: actual boundary used by image clip and contour.
 const maps=[
  [[.13,.16],[.31,-.05],[.45,.08],[.58,.05],[.83,-.01],[.99,.18],[.98,.42],[1.02,.67],[.94,.91],[.73,.95],[.55,1.03],[.39,.87],[.23,.94],[.06,.91],[-.015,.64],[.035,.43],[.02,.25]],
  [[.11,.22],[.30,.06],[.49,.04],[.63,.09],[.86,.04],[1.01,.20],[.97,.45],[1.01,.67],[.92,.91],[.69,.91],[.54,.97],[.36,1.04],[.18,.91],[.03,.88],[-.01,.59],[.03,.40],[.02,.27]],
  [[.17,.09],[.37,-.03],[.52,.09],[.67,.06],[.92,-.01],[.99,.24],[.94,.44],[1.04,.69],[.89,.96],[.68,.93],[.53,.98],[.44,.87],[.22,.96],[.06,.87],[-.03,.65],[.03,.42],[.05,.22]],
  [[.11,.14],[.27,-.05],[.44,.08],[.57,.035],[.82,-.035],[.98,.18],[.97,.39],[1.03,.65],[.88,.89],[.73,.91],[.53,1.055],[.41,.96],[.20,.97],[.025,.99],[-.01,.73],[.025,.53],[.005,.30]],
  [[.13,.11],[.31,-.03],[.42,.09],[.60,.06],[.82,-.018],[.99,.11],[.97,.36],[1.02,.64],[.95,.88],[.75,.94],[.59,.92],[.47,1.04],[.23,.94],[.045,.90],[-.015,.69],[.02,.50],[.014,.23]],
  [[.07,.23],[.23,.045],[.43,.09],[.55,.035],[.75,-.015],[.94,.04],[.98,.26],[1.03,.49],[.92,.83],[.77,.92],[.56,1.035],[.42,.89],[.24,.96],[.04,.97],[-.01,.73],[.015,.56],[.008,.40]],
  [[.12,.10],[.27,-.02],[.49,.03],[.61,.105],[.82,.13],[.99,.19],[.98,.40],[.97,.64],[.94,.87],[.71,.96],[.52,.96],[.39,.89],[.21,.94],[.05,.93],[-.025,.71],[.02,.47],[.02,.22]],
  [[.14,.09],[.34,-.025],[.53,.035],[.67,.07],[.89,.02],[1.02,.22],[.96,.46],[1.02,.65],[.9,.93],[.76,.89],[.56,1.035],[.35,.91],[.20,.96],[.063,.84],[.03,.65],[.035,.43],[.008,.22]],
  [[.09,.15],[.29,-.05],[.45,.085],[.60,.03],[.81,-.015],[.96,.17],[.97,.38],[1.02,.67],[.92,.81],[.71,.95],[.53,.99],[.38,.91],[.21,.95],[.05,.91],[.035,.7],[.023,.49],[.01,.27]],
  [[.08,.15],[.20,.01],[.42,.035],[.52,.055],[.75,-.02],[.96,.13],[.97,.38],[1.01,.54],[.95,.84],[.77,.89],[.68,1.04],[.41,.955],[.21,.98],[.035,.94],[.004,.73],[.014,.49],[.008,.27]]
 ];
 const q=maps[s%maps.length].map(a=>p(a[0],a[1]));
 return 'M '+q[0]+' C '+q.slice(1,4).join(' ')+' C '+q.slice(4,7).join(' ')+' C '+q.slice(7,10).join(' ')+' C '+q.slice(10,13).join(' ')+' C '+q.slice(13,16).join(' ')+' Q '+q[16]+' '+q[0]+' Z';
}
export const roomById=(id:string)=>chambers.find(r=>r.id===id);
