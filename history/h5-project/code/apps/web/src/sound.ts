let context:AudioContext|undefined;
export function sound(kind:'move'|'subtract'|'zero'|'win',enabled:boolean,vibration:boolean){
  if(vibration&&navigator.vibrate)navigator.vibrate(kind==='zero'?18:8);
  if(!enabled)return;
  try{context??=new AudioContext();void context.resume();const now=context.currentTime;const notes=kind==='win'?[523,659,784,1047]:kind==='zero'?[659,988]:kind==='subtract'?[440]:[320];
    for(const [i,frequency] of notes.entries()){const osc=context.createOscillator(),gain=context.createGain();osc.type='sine';osc.frequency.value=frequency;gain.gain.setValueAtTime(0,now+i*.09);gain.gain.linearRampToValueAtTime(.075,now+i*.09+.008);gain.gain.exponentialRampToValueAtTime(.001,now+i*.09+.18);osc.connect(gain);gain.connect(context.destination);osc.start(now+i*.09);osc.stop(now+i*.09+.2);}
  }catch{/* Sound support never gates the game. */}
}
