/* KLIK SOUNDS — the KLIK app's recorded keyboards for JORIC MEDIA web pages (TELEX, TEXTER).
   Master copy: JAPPS/KLIK/WEB/klik.js. Each page keeps a copy next to it, with klik/KLIK.json and klik/<ID>.flac
   (the KLIK phone app's assets/KLIK.json + assets/sounds). Clips are [start, length] in 48 kHz frames.
   KLIK.packs() → the list · KLIK.load(id) · KLIK.tap(id, volume, key) plays one key: a press, then its release 72 ms later,
   like KLIK itself (KEY RELEASE 0.35, VARIETY 0.5). key 'space' is a little deeper, 'back' a little lighter. */
window.KLIK=(()=>{
  const RATE=48000,base='klik/',bufs={},waits={};let list=null,listP=null,ctx=null;
  const get=(url,type)=>new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('GET',url);x.responseType=type;
    x.onload=()=>(x.status===200||x.status===0)&&x.response?ok(x.response):no(new Error('KLIK '+url));x.onerror=no;x.send()});
  function useContext(c){ctx=c}
  function ac(){if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();return ctx}
  function packs(){if(!listP)listP=get(base+'KLIK.json','json').then(a=>(list=Array.isArray(a)?a:JSON.parse(a))).catch(()=>{listP=null;return []});return listP}
  function load(id){
    if(bufs[id])return Promise.resolve(bufs[id]);if(waits[id])return waits[id];const c=ac();
    return waits[id]=Promise.all([packs(),get(base+id+'.flac','arraybuffer')])
      .then(([a,ab])=>new Promise((ok,no)=>c.decodeAudioData(ab,ok,no)).then(b=>{const info=a.find(p=>p.id===id);if(!info)throw 0;return bufs[id]={b,info,at:{}}}))
      .catch(()=>{delete waits[id];return null});
  }
  /* where the click really begins, so a quiet lead-in is never heard as delay */
  function startOf(P,i){
    if(P.at[i]!=null)return P.at[i];const sr=P.b.sampleRate,[s0,n0]=P.info.clips[i];
    const s=Math.round(s0/RATE*sr),n=Math.min(Math.round(n0/RATE*sr),P.b.length-s),look=Math.min(n,Math.round(sr/20));
    const L=P.b.getChannelData(0),R=P.b.numberOfChannels>1?P.b.getChannelData(1):L;let pk=0;
    for(let k=0;k<look;k++)pk=Math.max(pk,Math.abs(L[s+k]),Math.abs(R[s+k]));
    let at=s;for(let k=0;k<look;k++)if(Math.abs(L[s+k])>=pk*.12||Math.abs(R[s+k])>=pk*.12){at=s+Math.max(0,k-Math.round(24*sr/RATE));break}
    return P.at[i]=at;
  }
  function play(P,i,gain,rate,pan,delay){
    const c=ac(),cl=P.info.clips[i];if(!cl||gain<=0)return;const sr=P.b.sampleRate;
    const s=startOf(P,i),end=Math.round((cl[0]+cl[1])/RATE*sr);if(end-s<2)return;
    const src=c.createBufferSource();src.buffer=P.b;src.playbackRate.value=rate;
    const g=c.createGain();g.gain.value=gain;src.connect(g);let out=g;
    if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;g.connect(p);out=p}
    out.connect(c.destination);src.start(c.currentTime+(delay||0),s/sr,(end-s)/sr);
  }
  const pick=a=>a&&a.length?a[Math.floor(Math.random()*a.length)]:null;
  const jit=a=>1+(Math.random()*2-1)*a*.5;
  function tap(id,vol,key){
    const P=bufs[id];if(!P){load(id);return}
    const clip=pick(P.info.pool);if(clip==null)return;
    const v=(vol==null?.5:vol)*(key==='back'?.75:1),pan=(Math.random()*2-1)*.16;
    const rate=jit(.04)*(key==='space'?.93:key==='back'?1.08:1);
    play(P,clip,.9*v*jit(.12),rate,pan,0);
    const up=pick(P.info.up),short=P.info.clips[clip][1]<7200;
    if(up!=null)play(P,up,.35*v*jit(.1),jit(.03),pan,.072);
    else if(P.info.group!=='BEEPS'&&short)play(P,clip,.35*.45*v*jit(.1),rate*1.12,pan,.072);
  }
  return {packs,load,tap,useContext};
})();
