import data from './public-study-images.json';
type Still={src:string;width:number;height:number};
const images:Record<string,Still>=data;
export const studyStill=(id:string)=>images[id];
