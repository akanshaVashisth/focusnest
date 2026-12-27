export type Sound = 'gamma' | 'rain' | 'ocean' | 'forest' | 'brown';
export const sounds: {id:Sound; name:string; description:string}[] = [
  {id:'gamma',name:'40 Hz Gamma',description:'Stereo binaural tone'}, {id:'rain',name:'Rain',description:'Soft, steady rainfall'}, {id:'ocean',name:'Ocean',description:'Slow rolling waves'}, {id:'forest',name:'Forest',description:'Gentle woodland air'}, {id:'brown',name:'Brown noise',description:'Deep, warm noise'}
];
export const binauralFrequencies={left:200,right:240};
type Channel={gain: GainNode; sources: (OscillatorNode | AudioBufferSourceNode)[]; extra: AudioNode[]};
export class SoundEngine {
  private context:AudioContext|null=null;
  private master:GainNode|null=null;
  private channels=new Map<Sound,Channel>();
  async play(id:Sound,volume:number) {
    if(!this.context) { this.context=new AudioContext();this.master=this.context.createGain();this.master.gain.value=.45;this.master.connect(this.context.destination); }
    const ctx=this.context; await ctx.resume(); if(this.channels.has(id)) {this.volume(id,volume);return;}
    const gain=ctx.createGain();gain.gain.value=0;gain.connect(this.master!);const sources:Channel['sources']=[],extra:AudioNode[]=[];
    if(id==='gamma') {
      const merger=ctx.createChannelMerger(2); merger.connect(gain);extra.push(merger);
      [binauralFrequencies.left,binauralFrequencies.right].forEach((frequency,index)=>{const osc=ctx.createOscillator();osc.type='sine';osc.frequency.value=frequency;osc.connect(merger,0,index);osc.start();sources.push(osc);});
    } else {
      const length=ctx.sampleRate*8,buffer=ctx.createBuffer(2,length,ctx.sampleRate);for(let c=0;c<2;c++){const data=buffer.getChannelData(c);let last=0;for(let i=0;i<length;i++){const white=Math.random()*2-1;last=(last+.02*white)/1.02;const fade=Math.min(1,i/400,(length-i-1)/400);data[i]=(id==='brown'||id==='ocean'?last*3.5:white*.32)*fade;}}
      const source=ctx.createBufferSource();source.buffer=buffer;source.loop=true;const filter=ctx.createBiquadFilter();filter.type=id==='rain'?'highpass':'lowpass';filter.frequency.value=id==='rain'?650:id==='forest'?950:id==='ocean'?350:180;source.connect(filter);
      if(id==='ocean'||id==='forest') { const swell=ctx.createGain();swell.gain.value=.65;const lfo=ctx.createOscillator();lfo.frequency.value=id==='ocean'?.15:.25;const depth=ctx.createGain();depth.gain.value=.28;lfo.connect(depth);depth.connect(swell.gain);filter.connect(swell);swell.connect(gain);lfo.start();sources.push(lfo);extra.push(swell,depth); } else filter.connect(gain);
      source.start();sources.push(source);extra.push(filter);
    }
    this.channels.set(id,{gain,sources,extra});this.volume(id,volume);
  }
  volume(id:Sound,value:number){const ch=this.channels.get(id);if(ch&&this.context)ch.gain.gain.setTargetAtTime(Math.max(0,Math.min(1,value))*(id==='gamma'?.18:.42),this.context.currentTime,.06);}
  stop(id:Sound){const ch=this.channels.get(id);if(!ch||!this.context)return;this.channels.delete(id);const end=this.context.currentTime+.18;ch.gain.gain.setTargetAtTime(0,this.context.currentTime,.025);ch.sources.forEach(source=>{try{source.stop(end);}catch{} });window.setTimeout(()=>{ch.sources.forEach(n=>n.disconnect());ch.extra.forEach(n=>n.disconnect());ch.gain.disconnect();},220);}
  async close(){this.channels.forEach((_,id)=>this.stop(id));await this.context?.close();this.context=null;this.master=null;}
}
