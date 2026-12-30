export type Study={id:string;title:string;date:string;status:string;note:string;images:{id:string;caption:string}[]};
const im=(id:string,caption:string)=>({id,caption});
export const working:Study[]=[
 {id:'ecdysis',title:'Ecdysis',date:'30 December 2026',status:'Membrane and listening',note:'A membrane cracks or leaks. The camera and the ear need not occupy the same place. Ecdysis returns to the October idea of individual time in material, and to Loam’s distinction between root and centre.',images:[im('studio:ecdysis','Seam / Passage'),im('studio-nacre','Nacre · edited, imagined membrane'),im('studio-marl','Marl · fixed evolving material')]},
 {id:'saltbridge',title:'Saltbridge',date:'30 December 2026',status:'Grains and vibration',note:'Grains bond and draw liquid away from dangerous puddles. Evaporation leaves a white crystalline bridge. A vibration can cross the new material; remove a grain and the path may break.',images:[im('studio-saltbridge','Capillary bridge')]},
 {id:'living',title:'Living Canvas',date:'30 December 2026',status:'Six silent visual studies',note:'Bodies, surfaces and contact shape hue, stroke width and transparency. A surface can continue changing when the bodies are absent; peeling becomes another way for one state to make the next.',images:[im('studio:living','Living Canvas · mature field B'),im('studio-matrix','Six silent visual variants')]},
 {id:'object',title:'Object Loop',date:'30 December 2026',status:'Silent material study',note:'Paper, film, joints and scars exchange moisture and tension. Crossings rebind or break. The objects follow their own material cycles.',images:[im('studio:object','Object Loop / first observation'),im('studio-object2','Object Loop · second observation')]},
 {id:'ink-pool',title:'Ink Pool',date:'30 December 2026',status:'Pigment and paper · silent studies',note:'Feet carry wet pigment. Pools continue drying and marbling even without ants. As the paper soaks and buckles, valleys collect pigment; wear opens tears and holes which may drain the ink or become passages.',images:[im('study-ink-pool-crossing','Seed 1083 · 97 s · pigment crossing'),im('study-ink-pool-marbling','Seed 1083 · 589 s · marbling'),im('study-ink-pool-fibre','Seed 1083 · 155 s · torn fibres and doorway'),im('study-ink-pool-wide','Seed 1083 · 20 min · wider field')]}
];
export const preserved:Study[]=[
 {id:'negative',title:'Negative Cast / 음각',date:'29 December 2026',status:'Audiovisual experiment',note:'A reversal of ANT’s accumulating routes: repeated traffic cuts a thin membrane. The empty space becomes a material condition that can change later vibration.',images:[im('study-negative','The membrane remains changed')]},
 {id:'interbody',title:'INTERBODY / 사이의 물체',date:'29 December 2026',status:'Relations as material · two seeds',note:'A temporary relationship between bodies can become a material of its own. It forms, dries, breaks and can be transported.',images:[im('study-interbody41','Seed 41 · 125.3 s'),im('study-interbody68','Seed 68 · 99.75 s')]},
 {id:'interleaf',title:'Interleaf / 겹결',date:'29 December 2026',status:'Fibres and grain',note:'Hanji’s memory meets INTERBODY’s temporary relationships. Fibres can form and persist independently of roots; the grain study explores how their direction and crossings affect transmission.',images:[im('study-interleaf','Fibres and roots'),im('study-grain','Grain · direction and junctions')]},
 {id:'rooms',title:'Rooms of Time / Hollow',date:'29 December 2026',status:'Spatial and acoustic studies',note:'Room size, shape and connection become conditions for the bodies. In Hollow, their movements transform the cavities themselves.',images:[im('study-rooms','Rooms of Time · fixed-room experiment'),im('study-hollow','Hollow · body-formed cavities')]},
 {id:'expression',title:'Three expressions of Hollow',date:'29 December 2026',status:'Three visual trials',note:'Dry Rubbing, Transmission and Work Traces observe the same world at the same moment, seeking a less game-like visual language. Each changes how the material is seen.',images:[im('study-rubbing','Dry Rubbing · 241 s'),im('study-transmission','Transmission · 241 s'),im('study-work-of-time','Work Traces · 241 s')]},
 {id:'morphology',title:'Body signals / independent SVG',date:'12 December 2026',status:'Body and movement studies',note:'Articulation, minimal shapes and feelers test what makes a body readable. The exploration also asks how a slower step changes perception without changing travel.',images:[im('study-morphology','SVG · levels of detail'),im('study-minimum','Minimum body signals'),im('study-feelers','Feelers · alternative forms')]}
];
export const parallel:Study[]=[
 {id:'aftersoil-forks',title:'Aftersoil’s side directions',date:'15 December 2026',status:'Shared Aftersoil origin',note:'Lamina, Section Sound Lab, Petal-Wind and Raw Organism branch from the same Aftersoil revision as Verso. Each explores a different way of tuning, listening or moving material.',images:[im('studio:petal','Petal-Wind / recorded gust and pollen'),im('studio:raw','Raw Organism / recorded experiment')]}
];

export const otherBranches:Study[]=[
 {id:'returning-activity',title:'Returning Activity',date:'2 December 2026',status:'A return to fracture–sintering',note:'Over 72 seconds of fixed input, changed material history delays the first rupture but leads to more events. Undertow grows from this study.',images:[]},
 {id:'undertow',title:'Undertow / 잔류',date:'12 December 2026',status:'A world after absence',note:'5,800 moving points read traces, sediment and current. Two worlds with the same seed run for ten seconds; then the bodies disappear for four. Different material retention leaves visibly different ground when they return.',images:[im('study-undertow','Undertow · seed 0714'),im('study-undertow-absence','Matched absence / 420 ticks'),im('study-undertow-return','Returned colony / 510 ticks')]},
 {id:'suture',title:'Suture',date:'15 December 2026 · replayed 30 December',status:'Knots and filaments · Aftersoil branch',note:'An encounter or crossing can create a knot. A filament may slip, rupture or leave a scar even without ants.',images:[im('study-suture-60','30 Dec replay · 60.23 s'),im('study-suture-300','30 Dec replay · 300.2 s')]},
 {id:'seep',title:'Seep / 스밈',date:'15 December 2026 · replayed 30 December',status:'Moisture and living passages · Aftersoil branch',note:'Hanji fibres guide water and pigment. Roots may graft and conduct vibration and moisture; flowers and seeds continue their cycles without ants.',images:[im('study-seep-60','30 Dec replay · 60.3 s'),im('study-seep-300','30 Dec replay · 300.27 s')]}
];
export const provenance:Record<string,string>={
 ecdysis:'Ecdysis Seam: MACRO_VISION_THOUGHTS.md; Ecdysis Live: LOAM_AND_NEXT.md. 30 Dec captures.',
 saltbridge:'Saltbridge, README.md; earlier bridge observation.',
 living:'Living Canvas, BRAINSTORM_NEON.md. The notes return to main, Loam, Ecdysis and Saltbridge. Six silent observations, 30 Dec.',
 object:'Object Loop, README.md. The study reuses Ecdysis gait and rendering, with its own material loop.',
 'ink-pool':'Ink Pool exp2 (marbling) and exp3 (crossing, tearing and wider field), README files. Independent material loop; Ecdysis gait reused.' ,
 negative:'Negative Cast, 29 Dec, final-take and README.md. Still from the film.',
 interbody:'INTERBODY, 29 Dec. Prototype captures of seeds 41 and 68.',
 interleaf:'Interleaf and Grain, 29 Dec. Fibre-root observations and continued directional material research.',
 rooms:'Rooms of Time and Hollow, 29 Dec. Original observation films.',
 expression:'Hollow expression studies, 29 Dec. Three views of the same recorded time.',
 morphology:'SVG body studies, 12 Dec. The feeler study favored candidate C; step timing remained open.',
 'aftersoil-forks':'Petal-Wind and Raw Organism: original branch observations. Shared ancestor 48c55f6e.',
 'returning-activity':'Returning Activity, 2 Dec · aae2d0f9. Original fixed-input study.',
 undertow:'Undertow 6d8149ec, direct parent aae2d0f9. Matched retention 20 vs 95: settled area at 420 ticks 0% vs 2.404%; three-second return. Original captures.',
 suture:'Suture 5be59299, separate Aftersoil branch. Muted 30 Dec replay of original source, seed 2026: at 300.2 s, 12 knots, 7 edges, 18 scars, 5 ants.',
 seep:'Seep df4f5d53, separate Aftersoil branch. Muted 30 Dec replay of original source, seed 2026: at 300.27 s, 18 sites, 6 blooms, 17 bridges, 29 fallen petals, 16 pollinations, 20 grafts.'
};
export const affinities:Record<string,{href:string;label:string}[]>={
 undertow:[{href:'/ant/early#process-absence',label:'Main / continuity after absence (documented reference)'},{href:'#study-negative',label:'Negative Cast · absence continues'}],
 suture:[{href:'#study-interbody',label:'INTERBODY · a relationship becomes an object'},{href:'#study-ecdysis',label:'Ecdysis · trail sheath'}],
 seep:[{href:'#study-object',label:'Object Loop · material becomes a passage'},{href:'#study-interleaf',label:'Interleaf · persistent conducting fibre'},{href:'#study-ink-pool',label:'Ink Pool · material and passage change together'}],
 'ink-pool':[{href:'/ant/hanji',label:'Hanji · pigment and memory after absence'},{href:'#study-seep',label:'Seep · wet fibres and living passage'},{href:'#study-object',label:'Object Loop · coupled material conditions'}]
};
