import data from './public-process-images.json';
import {medium} from './media';
import {organicFrame} from './organic-media';
import {atlasStill} from './burrow-media';
type ImageRef={src:string;width?:number;height?:number};
type ProcessFrame=ImageRef&{canvas?:ImageRef};
const images:Record<string,ProcessFrame>=data;
export function processImage(id:string,canvas=false):ImageRef|undefined{
 if(id.startsWith('plate:')){const m=medium(id.slice(6));return m?.plate?{src:m.plate}:undefined}
 if(id.startsWith('poster:')){const m=medium(id.slice(7));return m?.poster?{src:m.poster,width:m.width,height:m.height}:undefined}
 if(id.startsWith('organic:'))return organicFrame(id.slice(8));
 if(id.startsWith('studio:'))return atlasStill(id.slice(7));
 const frame=images[id];return canvas?(frame?.canvas??frame):frame;
}
