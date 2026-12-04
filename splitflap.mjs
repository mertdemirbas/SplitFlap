export function normalize(text,width){
  if(!Number.isInteger(width)||width<1||width>120)throw new RangeError('width must be 1–120');
  return Array.from(String(text).normalize('NFC').toLocaleUpperCase('tr-TR')).slice(0,width).concat(Array(width).fill(' ')).slice(0,width);
}

export function changes(previous,next){
  if(previous.length!==next.length)throw new RangeError('width mismatch');
  return next.flatMap((char,i)=>char===previous[i]?[]:[{index:i,from:previous[i],to:char}]);
}

export class SplitFlap {
  constructor(host,{width=24,stagger=18,duration=170}={}){
    this.host=host; this.width=width; this.stagger=stagger; this.duration=duration;
    this.current=normalize('',width); this.cells=[]; this.pending=[];
    host.classList.add('splitflap'); host.setAttribute('role','img');
    for(const c of this.current){
      const cell=document.createElement('span'); cell.className='flap';
      cell.setAttribute('aria-hidden','true'); cell.textContent=c; host.append(cell);this.cells.push(cell);
    }
    host.setAttribute('aria-label','');
  }
  setText(text){
    const target=normalize(text,this.width);
    this.pending.forEach(x=>clearTimeout(x)); this.pending=[];
    this.cells.forEach(x=>x.getAnimations().forEach(a=>a.cancel()));
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const diff=changes(this.current,target);
    for(const {index,to} of diff){
      const apply=()=>{
        const cell=this.cells[index]; cell.textContent=to; this.current[index]=to;
        if(!reduced)cell.animate([{transform:'rotateX(-85deg)',opacity:0.5},{transform:'rotateX(0deg)',opacity:1}],{duration:this.duration,easing:'ease-out'});
      };
      if(reduced)apply();else this.pending.push(setTimeout(apply,index*this.stagger));
    }
    this.host.setAttribute('aria-label',target.join('').trimEnd());
  }
}
