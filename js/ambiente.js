/* Operación K · capa de ambiente
   - Fondo 3D neón (rejilla synthwave, estrellas y contenedores de cristal con aristas doradas que flotan).
   - Música ambiental original, pregrabada una vez con OfflineAudioContext y reproducida en bucle (no se traba al dibujar).
   - Voz del guía con la síntesis del navegador, sincronizada con el busto Tron.
   Usa las variables globales de app.js (ctx, activeSound, state, reduced, guide, bustTalk, startAvatar). */
(()=>{
'use strict';
const KEY='opk.ambiente',pref=Object.assign({musica:true,voz:true},(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}})());
const savePref=()=>{try{localStorage.setItem(KEY,JSON.stringify(pref))}catch{}};
const soundOn=()=>typeof activeSound!=='undefined'&&activeSound&&state.sound;

/* ---------------- fondo 3D ---------------- */
// Rendimiento: lo que no se mueve (cielo, estrellas, sol, suelo y líneas de fuga) se pinta una vez en un lienzo aparte.
// En cada fotograma solo se copian esa capa, las líneas que avanzan y los cubos, sin shadowBlur.
const cv=document.createElement('canvas');cv.id='ambiente';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
const g=cv.getContext('2d',{alpha:false});let W=0,H=0;
const base=document.createElement('canvas'),bg=base.getContext('2d');
const rnd=(i)=>{const a=Math.sin(i*12.9898+7.13)*47123.81;return a-Math.floor(a)};
const COLS=['84,244,228','255,118,179','255,226,129','143,123,255'];
const LABELS=['K','3:4','×2','÷3','a/b','1:5','k=6','x·y'];
const CUBES=Array.from({length:9},(_,i)=>({x:(rnd(i+40)-.5)*30,y:1.2+rnd(i+70)*4.5,z:13+rnd(i+20)*18,s:.45+rnd(i+90)*.6,r:rnd(i+3)*6,v:(rnd(i+5)-.5)*.5,c:COLS[i%4],t:LABELS[i%8]})).sort((a,b)=>b.z-a.z);
function proj(x,y,z,camY=1.6){const f=H*.9/Math.max(.1,z);return[W/2+x*f,H*.42-(y-camY)*f,f]}
function paintBase(){
 base.width=W;base.height=H;const hz=H*.42,b=bg;
 const sky=b.createLinearGradient(0,0,0,hz);sky.addColorStop(0,'#050813');sky.addColorStop(.7,'#0d1030');sky.addColorStop(1,'#2a1240');b.fillStyle=sky;b.fillRect(0,0,W,hz);
 for(let i=0;i<140;i++){const p=rnd(i+900);b.globalAlpha=.25+.55*rnd(i+1300);b.fillStyle=p>.85?'#ffe7a3':'#cfe9ff';b.fillRect(rnd(i)*W,rnd(i+500)*.55*hz*1.6,p>.9?2:1,p>.9?2:1)}b.globalAlpha=1;
 const sx=W*.72,sy=hz,sr=Math.min(W,H)*.13,sun=b.createLinearGradient(0,sy-sr,0,sy);sun.addColorStop(0,'#ffe281');sun.addColorStop(1,'#ff4f9a');
 b.save();b.beginPath();b.arc(sx,sy,sr,Math.PI,0);b.clip();b.fillStyle=sun;b.globalAlpha=.3;b.fillRect(sx-sr,sy-sr,sr*2,sr);
 b.globalAlpha=1;b.fillStyle='#0d1030';for(let i=0;i<6;i++){const yy=sy-sr*.08-i*sr*.15;b.fillRect(sx-sr,yy,sr*2,2+i*.9)}b.restore();
 const fl=b.createLinearGradient(0,hz,0,H);fl.addColorStop(0,'#1a0d33');fl.addColorStop(1,'#04060f');b.fillStyle=fl;b.fillRect(0,hz,W,H-hz);
 const glow=b.createRadialGradient(sx,sy,0,sx,sy,sr*3);glow.addColorStop(0,'rgba(255,90,160,.14)');glow.addColorStop(1,'rgba(255,90,160,0)');b.fillStyle=glow;b.fillRect(0,0,W,H);
 b.lineWidth=1;for(let i=-20;i<=20;i++){const p=proj(i*2,0,1),q=proj(i*2,0,60);b.strokeStyle=`rgba(47,216,255,${.28-Math.abs(i)*.008})`;b.beginPath();b.moveTo(p[0],p[1]);b.lineTo(q[0],q[1]);b.stroke()}
 b.strokeStyle='rgba(255,112,174,.7)';b.lineWidth=1.5;b.beginPath();b.moveTo(0,hz);b.lineTo(W,hz);b.stroke();
}
function resize(){W=innerWidth;H=innerHeight;cv.width=W;cv.height=H;paintBase();frame(performance.now()/1000)}
addEventListener('resize',()=>{clearTimeout(resize.t);resize.t=setTimeout(resize,150)});
function frame(t){
 const hz=H*.42;g.drawImage(base,0,0);
 // líneas horizontales del suelo que avanzan: tres grupos de opacidad, un trazo por grupo
 const off=(t*1.4)%2,grp=[new Path2D(),new Path2D(),new Path2D()];
 for(let i=0;i<26;i++){const z=1+i*2-off;if(z<.6)continue;const y=hz+H*.9*1.6/z;if(y>H)continue;const p=grp[z<3?0:z<9?1:2];p.moveTo(0,y);p.lineTo(W,y)}
 g.lineWidth=1;['.5','.3','.12'].forEach((a,k)=>{g.strokeStyle=`rgba(192,98,255,${a})`;g.stroke(grp[k])});
 CUBES.forEach(c=>cube(c,t));
}
const EDGES=[];for(let a=0;a<8;a++)for(let b=a+1;b<8;b++){const d=a^b;if(d===1||d===2||d===4)EDGES.push([a,b,d!==2&&(a&2)&&(b&2)])}
function cube(c,t){
 const ang=c.r+t*c.v,bob=Math.sin(t*.7+c.r)*.25,s=c.s,ca=Math.cos(ang),sa=Math.sin(ang),ctl=Math.cos(.35),stl=Math.sin(.35);
 const V=[];for(const x of[-s,s])for(const y of[-s,s])for(const z of[-s,s]){let X=x*ca-z*sa,Z=x*sa+z*ca,Y=y*ctl-Z*stl;Z=y*stl+Z*ctl;V.push(proj(c.x+X,c.y+bob+Y,c.z+Z))}
 const fade=Math.max(.12,Math.min(.6,1.25-c.z/30)),side=new Path2D(),top=new Path2D(),box=new Path2D();
 for(const [a,b,isTop] of EDGES){const p=isTop?top:side;p.moveTo(V[a][0],V[a][1]);p.lineTo(V[b][0],V[b][1])}
 [0,1,3,2].forEach((k,i)=>i?box.lineTo(V[k][0],V[k][1]):box.moveTo(V[k][0],V[k][1]));
 g.fillStyle=`rgba(${c.c},${(fade*.12).toFixed(3)})`;g.fill(box);
 g.lineWidth=5;g.strokeStyle=`rgba(${c.c},${(fade*.18).toFixed(3)})`;g.stroke(side);g.strokeStyle=`rgba(255,231,163,${(fade*.18).toFixed(3)})`;g.stroke(top);
 g.lineWidth=1.4;g.strokeStyle=`rgba(${c.c},${fade.toFixed(3)})`;g.stroke(side);g.strokeStyle=`rgba(255,231,163,${fade.toFixed(3)})`;g.stroke(top);
 const m=proj(c.x,c.y+bob,c.z);g.fillStyle=`rgba(244,247,255,${fade.toFixed(3)})`;g.font=`700 ${Math.max(9,m[2]*s*.5)|0}px Bahnschrift,'Segoe UI',sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(c.t,m[0],m[1]);
}
let last=0;function loop(t){if(!document.hidden&&!reduced()&&t-last>40){frame(t/1000);last=t}requestAnimationFrame(loop)}
resize();requestAnimationFrame(loop);

/* ---------------- música ambiental ---------------- */
// Composición original: synthwave lento en La menor (Am · F · C · G), 84 bpm, 8 compases en bucle.
const BPM=84,SD=60/BPM/4,BARS=8,LOOP=BARS*16*SD;
const CH=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],BASS=[45,41,36,43];
const hz=m=>440*2**((m-69)/12);
let buf=null,src=null,musGain=null,rendering=false;
function render(){
 const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!O||rendering||buf)return;rendering=true;
 const sr=44100,tail=4,cx=new O(2,Math.round((LOOP+tail)*sr),sr);
 const out=cx.createGain();out.gain.value=.9;out.connect(cx.destination);
 // eco estéreo para el arpegio
 const dl=cx.createDelay(1),fb=cx.createGain(),dlp=cx.createBiquadFilter();dl.delayTime.value=SD*3;fb.gain.value=.38;dlp.type='lowpass';dlp.frequency.value=2600;dl.connect(dlp);dlp.connect(fb);fb.connect(dl);dlp.connect(out);
 const note=(t,f,d,type,vol,cut,send=0,det=0)=>{const o=cx.createOscillator(),gg=cx.createGain(),lp=cx.createBiquadFilter();o.type=type;o.frequency.value=f;o.detune.value=det;lp.type='lowpass';lp.frequency.value=cut;lp.Q.value=2;
  gg.gain.setValueAtTime(0,t);gg.gain.linearRampToValueAtTime(vol,t+Math.min(.6,d*.3));gg.gain.setTargetAtTime(0,t+d*.7,d*.25);o.connect(lp);lp.connect(gg);gg.connect(out);if(send){const s=cx.createGain();s.gain.value=send;gg.connect(s);s.connect(dl)}o.start(t);o.stop(t+d*1.6+.1)};
 for(let b=0;b<BARS;b++){const k=Math.floor(b/2)%4,t0=b*16*SD,ch=CH[k];
  if(b%2===0)ch.forEach(m=>{note(t0,hz(m),32*SD,'sawtooth',.045,900,0,-7);note(t0,hz(m),32*SD,'sawtooth',.045,900,0,7)});
  for(let s=0;s<16;s+=2)note(t0+s*SD,hz(BASS[k]),SD*1.8,'triangle',s%4?.12:.17,600);
  const arp=[ch[0]+12,ch[1]+12,ch[2]+12,ch[1]+24,ch[2]+12,ch[0]+24,ch[1]+12,ch[2]+12];
  for(let s=0;s<16;s++)if(s%2===0||b>=4)note(t0+s*SD,hz(arp[s%8]),SD*.9,'square',.022,2200,.55);
  for(let q=0;q<4;q++){const t=t0+q*4*SD,o=cx.createOscillator(),gg=cx.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(42,t+.16);gg.gain.setValueAtTime(.32,t);gg.gain.exponentialRampToValueAtTime(.001,t+.28);o.connect(gg);gg.connect(out);o.start(t);o.stop(t+.3)}
  for(let q=0;q<8;q++){const t=t0+(q*2+1)*SD,n=cx.createBufferSource(),nb=cx.createBuffer(1,sr*.05,sr),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);n.buffer=nb;const hp=cx.createBiquadFilter();hp.type='highpass';hp.frequency.value=7000;const gg=cx.createGain();gg.gain.value=.05;n.connect(hp);hp.connect(gg);gg.connect(out);n.start(t)}
 }
 const done=r=>{const n=Math.round(LOOP*sr),lb=cx.createBuffer(2,n,sr);
  for(let c=0;c<2;c++){const s=r.getChannelData(c),d=lb.getChannelData(c);d.set(s.subarray(0,n));for(let i=0;i<tail*sr&&n+i<s.length;i++)d[i]+=s[n+i]}buf=lb;rendering=false;sync()};
 const p=cx.startRendering();if(p&&p.then)p.then(done).catch(()=>{rendering=false});else cx.oncomplete=e=>done(e.renderedBuffer);
}
function play(){if(!ctx||!buf||src)return;musGain=ctx.createGain();musGain.gain.value=0;musGain.connect(ctx.destination);
 src=ctx.createBufferSource();src.buffer=buf;src.loop=true;src.connect(musGain);src.start();musGain.gain.setTargetAtTime(talking?.09:.28,ctx.currentTime,1.2)}
function stop(){if(!src)return;const s=src,gg=musGain;src=null;musGain=null;try{gg.gain.setTargetAtTime(0,ctx.currentTime,.4);setTimeout(()=>{try{s.stop()}catch{}},1600)}catch{}}
function sync(){const want=soundOn()&&pref.musica;if(want){if(!buf)render();else play()}else stop();btns()}
function duck(on){if(musGain&&ctx)musGain.gain.setTargetAtTime(on?.09:.28,ctx.currentTime,.25)}

/* ---------------- voz del guía ---------------- */
const VOX={ok:'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined',v:null};
let talking=false;
function pickVoice(){let best=null,bs=-99;try{const FEM=/helena|laura|elvira|sabina|dalia|paulina|m[oó]nica|marisol|luc[ií]a|paloma|conchita|pen[eé]lope|lupe|esperanza|ximena|abril|irene|estrella|google espa[nñ]ol|female|mujer/i,MASC=/pablo|[aá]lvaro|jorge|diego|enrique|juan|carlos|ra[uú]l|miguel|sergio|andr[eé]s|gonzalo|male|hombre/i;
 for(const v of speechSynthesis.getVoices()){const l=(v.lang||'').toLowerCase().replace('_','-');if(!l.startsWith('es'))continue;const n=v.name||'',s=(FEM.test(n)?6:MASC.test(n)?-8:0)+(/natural|neural|online|premium|enhanced/i.test(n)?3:0)+(l==='es-es'?2:0);if(s>bs){bs=s;best=v}}}catch{}VOX.v=best}
if(VOX.ok){pickVoice();speechSynthesis.addEventListener?.('voiceschanged',pickVoice)}
const spoken=t=>t.replace(/(\d)\s*\/\s*(\d)/g,'$1 entre $2').replace(/×/g,' por ').replace(/÷/g,' entre ').replace(/≈/g,' aproximadamente ').replace(/=/g,' igual a ').replace(/\bmL\b/g,'mililitros').replace(/km\/h/g,'kilómetros por hora').replace(/\bkm\b/g,'kilómetros').replace(/\bkg\b/g,'kilos').replace(/\bmin\b/g,'minutos').replace(/(\d) L\b/g,'$1 litros').replace(/2\.º ESO/g,'segundo de la ESO').replace(/·/g,', ');
function setTalk(on){talking=on;bustTalk=on?1:0;duck(on);document.querySelector('.guide')?.classList.toggle('talking',on);if(on&&typeof startAvatar==='function'&&document.getElementById('portrait'))startAvatar()}
function speak(text){if(!VOX.ok)return;try{speechSynthesis.cancel()}catch{}setTalk(false);
 if(!text||!pref.voz||!soundOn())return;if(!VOX.v)pickVoice();
 const u=new SpeechSynthesisUtterance(spoken(text));if(VOX.v){u.voice=VOX.v;u.lang=VOX.v.lang}else u.lang='es-ES';u.rate=.98;u.pitch=1;
 u.onstart=()=>setTalk(true);u.onend=u.onerror=()=>setTalk(false);setTimeout(()=>{try{speechSynthesis.speak(u)}catch{}},120)}
function hush(){if(VOX.ok)try{speechSynthesis.cancel()}catch{}setTalk(false)}
// El guía habla cada vez que aparece su texto
const baseGuide=guide;let lastText='';
window.guide=function(t){baseGuide(t);lastText=t;speak(t)};
addEventListener('hashchange',hush);

/* ---------------- botones Música y Voz ---------------- */
const ICON={musica:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
 voz:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg>'};
const tools=document.querySelector('.tools'),setBtn=document.getElementById('settings');
for(const k of['musica','voz']){const b=document.createElement('button');b.id=k;b.innerHTML=ICON[k];b.onclick=()=>toggle(k);tools.insertBefore(b,setBtn)}
function btns(){for(const k of['musica','voz']){const b=document.getElementById(k),on=pref[k],name=k==='musica'?'Música':'Voz',key=k==='musica'?'B':'V';
 b.setAttribute('aria-pressed',String(on&&soundOn()));b.title=(on?`Quitar ${name.toLowerCase()}`:`Activar ${name.toLowerCase()}`)+` (${key})`+(on&&!soundOn()?' · necesita el sonido activado':'');b.setAttribute('aria-label',b.title)}}
function toggle(k){pref[k]=!pref[k];savePref();if(pref[k]&&typeof state!=='undefined'&&!state.sound)toggleSound();
 if(k==='voz'){if(pref.voz&&lastText&&document.getElementById('say'))speak(lastText);else hush()}sync();announce?.((k==='musica'?'Música ':'Voz ')+(pref[k]?'activada':'desactivada'))}
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented)return;const el=e.target;if(el.closest?.('input,textarea,select,[contenteditable]'))return;
 const k=e.key.toLowerCase();if(k==='b'){e.preventDefault();toggle('musica')}else if(k==='v'){e.preventDefault();toggle('voz')}});
// Comprueba el estado del sonido de la app (se activa con el primer clic) y arranca o para la música
let was=null;setInterval(()=>{const now=soundOn();if(now!==was){was=now;if(!now)hush();sync()}},400);
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});
btns();
window.__ambiente={get musica(){return !!src},get pista(){return buf&&buf.duration},get hablando(){return talking}};
})();
