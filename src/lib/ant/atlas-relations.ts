// Selected archive ancestry, documented returns, observations and shared questions.
export type RelationKind='archive'|'documented'|'theme'|'observation';
export type Relation={from:string;to:string;kind:RelationKind;label:string;sharedQuestion?:string};
const r=(from:string,to:string,kind:RelationKind,label:string):Relation=>({from,to,kind,label});
export const kinds:Record<RelationKind,string>={archive:'Source ancestry',documented:'Documented influence',theme:'Shared question',observation:'Recorded states'};
export const questions=[
 {id:'q-absence',short:'Absence',title:'What remains after absence?'},
 {id:'q-relation',short:'Relations',title:'When does a relation become material?'},
 {id:'q-listening',short:'Listening',title:'Where is sound heard?'},
 {id:'q-time',short:'Time',title:'Whose time is it?'}
];
export const atlasRelations:Relation[]=[
 r('origin2023','push','theme','Two separate studies of pushing, pulling and influence.'),
 r('push','early','theme','Push–Pull returns as an artistic question in ANT.'),
 r('early','birth','observation','The first Plate is a recorded state of the October studies.'),
 r('early','strata','archive','Contact, material birth and depth grow within the main source line.'),
 r('early','neon-history','theme','Neon independently revisits material history through fracture and residual stress.'),
 r('strata','dec-fork','archive','Hydrogen and Silk share the December main source.'),
 r('strata','silk','archive','Silk grows from the December main source.'),
 r('silk','loam','archive','Loam grows from Silk Forest.'),
 r('loam','section','archive','Section follows Loam.'),
 r('section','understory','archive','Understory follows Section.'),
 r('understory','hanji','archive','Understory leads to Aftersoil / Hanji.'),
 r('hanji','hanji-fork','archive','Separate material experiments share this Aftersoil origin.'),
 r('hanji','verso','archive','Verso grows from Aftersoil.'),
 r('verso','oneiric','archive','Selected archived ancestry toward the reserved Oneiric study.'),
 r('oneiric','afterimage','archive','Verified selected archive ancestry from the reserved study toward Afterimage.'),
 r('loam','studio-ecdysis','documented','Ecdysis returns to Loam’s different root and centre listening roles.'),
 r('studio-ecdysis','studio-object','documented','Object Loop borrows Ecdysis motion and rendering for a new material loop.'),
 r('studio-object','studio-ink-pool','documented','Ink Pool takes the material inquiry in its own direction.'),
 r('q-absence','strata','theme','Material can persist after bodies leave.'),
 r('q-absence','neon-history','theme','Residual stress remains when the drive ceases.'),
 r('q-absence','preserved','theme','Negative Cast makes absence a changed sounding condition.'),
 r('q-absence','studio-ink-pool','theme','Ink Pool drying and marbling can persist without ants.'),
 r('q-listening','loam','theme','Root and center can have different listening roles.'),
 r('q-listening','section','theme','A place can be heard in different ways.'),
 r('q-listening','studio-ecdysis','theme','What reaches the ear is not identical to the view.'),
 r('q-listening','studio-saltbridge','theme','A temporary bonded route can carry a vibration.'),
 r('q-relation','hanji','theme','A past root interval can return through a later root; paper renders moisture and pigment.'),
 r('q-relation','hanji-fork','theme','Seep and Suture ask different relational-material questions from the same ancestor.'),
 r('q-relation','studio-object','theme','Joints and crossings become material bodies.'),
 r('q-time','hanji','theme','An interval can remain after its original bodies leave.'),
 r('q-time','oneiric','theme','Independent-world observation reserved.'),
 r('q-time','afterimage','theme','One body can become two histories.')
];
const other=[
 r('preserved','strata','theme','Negative Cast reverses the accumulating route: absence changes the material.'),
 r('studio-ink-pool','hanji','theme','Pigment, moisture and what remains after the bodies leave.'),
 r('strata','studio-living','documented','Living Canvas returns to main’s persistent substrate, absence and the November artistic direction.')
];
export const directRelations=[...atlasRelations.filter(e=>!e.from.startsWith('q-')),...other];
export const questionMembers=(id:string)=>atlasRelations.filter(e=>e.from===id&&e.kind==='theme');
export const pair=(a:string,b:string)=>[a,b].sort().join('|');
export const peer=(e:Relation,id:string)=>e.from===id?e.to:e.from;
export const questionTitle=(id:string)=>questions.find(q=>q.id===id)?.title??id;
export const questionIdsFor=(room:string)=>questions.filter(q=>questionMembers(q.id).some(e=>e.to===room)).map(q=>q.id);
// The compact room list/announcement is always about the actual selected room.
// Drawing a question-group star must not turn the representative into a fake
// direct relation or hide the actual room's thematic peers.
export function roomRelated(room:string):Relation[]{
 const out:Relation[]=[],seen=new Set<string>();
 function add(e:Relation){const p=pair(e.from,e.to);if(!seen.has(p)){seen.add(p);out.push(e)}}
 directRelations.filter(e=>e.from===room||e.to===room).forEach(add);
 for(const q of questionIdsFor(room)){const members=questionMembers(q),own=members.find(m=>m.to===room);
  for(const m of members)if(m.to!==room)add({...r(room,m.to,'theme',questionTitle(q)+' '+(own?.label??'')+' '+m.label),sharedQuestion:q})
 }
 return out;
}
export type Scene={room:string;question:string;ids:Set<string>;paths:Relation[];questionIds:string[]};
export function relationScene(room='',question=''):Scene{
 const ids=new Set<string>(),paths:Relation[]=[],seen=new Set<string>();
 function add(e:Relation){const key=pair(e.from,e.to);if(seen.has(key))return;seen.add(key);paths.push(e);ids.add(e.from);ids.add(e.to)}
 if(room){
  ids.add(room);directRelations.filter(e=>e.from===room||e.to===room).forEach(add);
  const qs=questionIdsFor(room);
  for(const q of qs){const members=questionMembers(q),first=members[0];members.forEach(m=>ids.add(m.to));
   // Use the same canonical group spokes as an explicit question. They are
   // visual thematic comparisons, not invented direct room-to-room ancestry.
   if(first)for(const m of members.slice(1))add({...r(first.to,m.to,'theme',questionTitle(q)+' '+first.label+' '+m.label),sharedQuestion:q});
  }
  return {room,question:'',ids,paths,questionIds:qs};
 }
 if(question){
  const members=questionMembers(question),first=members[0];members.forEach(m=>ids.add(m.to));
  if(first)for(const m of members.slice(1))add({...r(first.to,m.to,'theme',questionTitle(question)+' '+first.label+' '+m.label),sharedQuestion:question});
  return {room:'',question,ids,paths,questionIds:[question]};
 }
 return {room:'',question:'',ids,paths,questionIds:[]};
}
