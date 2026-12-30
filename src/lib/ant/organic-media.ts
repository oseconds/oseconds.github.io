import data from './public-observation-images.json';
type Still={src:string;width:number;height:number};
const images:Record<string,Still>=data;
export const organicFrame=(id:string)=>images[id];
