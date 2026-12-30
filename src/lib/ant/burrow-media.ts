import data from './public-archive-images.json';
type Still={src:string;width:number;height:number};
const images:Record<string,Still>=data;
export const atlasStill=(id:string)=>images[id];
