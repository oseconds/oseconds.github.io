// Selected archive ancestry, documented returns, observations and shared questions.
export type RelationKind='archive'|'documented'|'theme'|'observation';
export type Relation={from:string;to:string;kind:RelationKind;label:string;sharedQuestion?:string};
const r=(from:string,to:string,kind:RelationKind,label:string):Relation=>({from,to,kind,label});
export const kinds:Record<RelationKind,string>={archive:'Verified selected archive ancestry',documented:'Documented conceptual return / reuse',theme:'Curatorial thematic comparison',observation:'Recorded observation / state'};
export const questions=[
 {id:'q-absence',short:'Absence',title:'What remains after absence?'},
 {id:'q-relation',short:'Relations',title:'When does a relation become material?'},
 {id:'q-listening',short:'Listening',title:'Where is sound heard?'},
 {id:'q-time',short:'Time',title:'Whose time is it?'}
];
export const atlasRelations:Relation[]=[
 r('origin2023','push','theme','Separate precedents: direct and indirect influence, pushing and pulling.'),
 r('push','early','theme','A separate Push–Pull visual and conceptual precedent; not verified Git ancestry.'),
 r('early','birth','observation','An October Plate state; not the next frame of one continuous film.'),
 r('early','strata','archive','Selected main archive lineage: contact, material birth and later local material history.'),
 r('early','neon-history','theme','Independent Neon experiment archived at the December main tip; not a merged code branch.'),
 r('strata','dec-fork','archive','Hydrogen sequence shares verified December main ancestry with Silk.'),
 r('strata','silk','archive','Silk descends from the selected December main archive, with intervening revisions omitted.'),
 r('silk','loam','archive','Verified selected archive revisions: Silk Forest to Loam.'),
 r('loam','section','archive','Verified selected archive revisions: Loam to Section.'),
 r('section','understory','archive','Verified selected archive revisions: Section to Understory.'),
 r('understory','hanji','archive','Verified selected archive ancestry into Aftersoil / Hanji.'),
 r('hanji','hanji-fork','archive','Verified shared Aftersoil ancestor of independent parallel material research.'),
 r('hanji','verso','archive','Verified selected Aftersoil / Hanji to Verso ancestor relation.'),
 r('verso','oneiric','archive','Selected archived ancestry toward the reserved Oneiric study.'),
 r('oneiric','afterimage','archive','Verified selected archive ancestry from the reserved study toward Afterimage.'),
 r('loam','studio-ecdysis','documented','Ecdysis working notes explicitly return to Loam’s root/center listening.'),
 r('studio-ecdysis','studio-object','documented','Object Loop notes describe reused Ecdysis gait/render material, with a different material loop.'),
 r('studio-object','studio-ink-pool','documented','Working notes describe an independent material direction; reuse/inspiration is not Git ancestry.'),
 r('q-absence','strata','theme','Compare persistent material after bodies leave.'),
 r('q-absence','neon-history','theme','Compare what changes when external drive ceases.'),
 r('q-absence','preserved','theme','Negative Cast makes absence a changed sounding condition.'),
 r('q-absence','studio-ink-pool','theme','Ink Pool drying and marbling can persist without ants.'),
 r('q-listening','loam','theme','Root and center can have different listening roles.'),
 r('q-listening','section','theme','Compare same-place listening variants with changed sound.'),
 r('q-listening','studio-ecdysis','theme','What reaches the ear is not identical to the view.'),
 r('q-listening','studio-saltbridge','theme','A temporary bonded route can carry a vibration.'),
 r('q-relation','hanji','theme','A past root interval can return through a later root; paper renders moisture and pigment.'),
 r('q-relation','hanji-fork','theme','Seep and Suture ask different relational-material questions from the same ancestor.'),
 r('q-relation','studio-object','theme','Compare joints and crossings as independent material bodies.'),
 r('q-time','hanji','theme','Compare a remembered interval with independent temporal histories.'),
 r('q-time','oneiric','theme','Independent-world observation reserved.'),
 r('q-time','afterimage','theme','Compare a shared initial body with diverging histories.')
];
const other=[
 r('preserved','strata','theme','Curatorial comparison: absence and retained material; Negative Cast inverts the accumulating route.'),
 r('studio-ink-pool','hanji','theme','Curatorial comparison: pigment, moisture and conditions that persist; distinct material systems, not direct influence.'),
 r('strata','studio-living','documented','Living Canvas BRAINSTORM_NEON.md explicitly returns to ANT main’s persistent substrate, absence and November generative direction; not Git ancestry.')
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
