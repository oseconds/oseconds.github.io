import data from './public-media.json';
type Medium = { poster:string; small:string; plate:string; video:string; width?:number; height?:number };
type Inventory = { media: Record<string,Medium>; worlds:string[] };
export const inventory:Inventory=data;
export const medium=(id:string):Medium|undefined=>inventory.media[id];
export const worldPath=(id:string,seed?:number)=>inventory.worlds.includes(id) ? '/ant-worlds/v6ce3efbc/'+id+'/index.html'+(seed===undefined?'':'?seed='+seed) : undefined;
