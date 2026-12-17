(() => {
"use strict";
const $=id=>document.getElementById(id), canvas=$("snowCanvas"),ctx=canvas.getContext("2d");
const S=900,C=450,R=438,rand=(a,b)=>a+Math.random()*(b-a);
const state={flakes:[],density:2,tiltX:0,tiltY:0,drag:false,night:true,glass:true,
snow:0,roofSnow:0,treeSnow:0,shakePower:0,spring:0,playing:false,audio:null,timer:null,note:0};
const setStatus=t=>$("statusText").textContent=t;
function addFlake(x,y,vx,vy,size=rand(1.8,4.8)){state.flakes.push({x,y,vx,vy,size,a:rand(.62,1),spin:rand(0,6.28),settled:false});}
function seedSnow(n=180){for(let i=0;i<n;i++){let a=rand(0,Math.PI*2),d=Math.sqrt(Math.random())*R*.88;addFlake(C+Math.cos(a)*d,C+Math.sin(a)*d,rand(-.25,.25),rand(-.2,.5));}}
function burst(power=1){
  state.shakePower=Math.min(2.5,state.shakePower+power);
  // Lift the settled blanket and launch particles radially with a strong swirling impulse.
  for(const f of state.flakes){if(f.settled){f.settled=false;f.vy=rand(-7,-2)*power;f.vx=rand(-5,5)*power;}else{let dx=f.x-C,dy=f.y-C,d=Math.max(30,Math.hypot(dx,dy));f.vx+=(-dy/d*rand(2,5)+dx/d*rand(-1,2))*power;f.vy+=(-dx/d*rand(2,5)+dy/d*rand(-1,2))*power;}}
  for(let i=0;i<Math.floor(100+power*110);i++){let a=rand(0,Math.PI*2),d=Math.sqrt(Math.random())*R*.8;let x=C+Math.cos(a)*d,y=C+Math.sin(a)*d;addFlake(x,y,Math.cos(a)*rand(2,8)*power+rand(-2,2),Math.sin(a)*rand(2,8)*power-rand(1,6),rand(2,5));}
  state.snow=Math.max(0,state.snow-5*power);$("snowAmount").textContent=Math.round(state.snow)+"%";$("snowProgress").style.width=state.snow+"%";
  setStatus("A flurry of winter magic!");
}
function path(points,fill,stroke=null,width=1){ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}}
function pine(x,y,s,variant=0){
 ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 ctx.fillStyle="#493c36";ctx.fillRect(-5,38,10,27);
 const greens=["#153d3b","#1d4b46","#285951"];
 for(let i=0;i<4;i++){let yy=-80+i*36,w=27+i*11;path([[-w,yy+35],[0,yy-22],[w,yy+35]],greens[(i+variant)%3]);path([[-w*.75,yy+31],[0,yy-22],[w*.1,yy+12]],"#eaf2ed");}
 ctx.restore();
}
function house(x,y,s,kind=0){
 ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 const wall=kind?"#8b6653":"#986047",roof=kind?"#263f50":"#3a465b";
 ctx.fillStyle=wall;ctx.fillRect(-63,-48,126,93);
 ctx.fillStyle=roof;path([[-78,-47],[0,-118],[78,-47]],roof);
 path([[-82,-47],[0,-126],[82,-47],[63,-52],[0,-105],[-63,-52]],"#f0f4f1");
 ctx.fillStyle="#e5ae61";ctx.fillRect(-43,-17,30,34);ctx.fillRect(17,-17,30,34);
 ctx.strokeStyle="#5d4036";ctx.lineWidth=4;ctx.strokeRect(-43,-17,30,34);ctx.strokeRect(17,-17,30,34);
 ctx.fillStyle="#49332e";ctx.fillRect(-8,3,25,42);
 ctx.fillStyle="#665048";ctx.fillRect(39,-119,16,50);
 ctx.fillStyle="#e9f0ed";ctx.beginPath();ctx.ellipse(0,46,105,13,0,0,Math.PI*2);ctx.fill();
 // chimney cap and warm window glow
 ctx.globalAlpha=.22;ctx.fillStyle="#ffd38b";ctx.beginPath();ctx.arc(-28,0,45,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
 ctx.restore();
}
function village(){
 // Distant blue hills and little village street
 ctx.fillStyle="#8098b1";ctx.beginPath();ctx.moveTo(0,545);ctx.quadraticCurveTo(180,390,360,525);ctx.quadraticCurveTo(610,380,900,530);ctx.lineTo(900,900);ctx.lineTo(0,900);ctx.fill();
 ctx.fillStyle="#dce8e9";ctx.beginPath();ctx.moveTo(0,605);ctx.quadraticCurveTo(180,535,330,590);ctx.quadraticCurveTo(570,510,900,620);ctx.lineTo(900,900);ctx.lineTo(0,900);ctx.fill();
 // Tiny lit village in layers
 pine(160,602,.83,0);pine(260,640,.56,1);pine(735,615,.85,2);pine(810,650,.56,0);
 house(470,625,1.02,0);house(640,666,.55,1);
 // Snow banks and winding path
 ctx.fillStyle="#f4f7f4";ctx.beginPath();ctx.moveTo(0,685);ctx.quadraticCurveTo(220,620,390,684);ctx.quadraticCurveTo(610,625,900,700);ctx.lineTo(900,900);ctx.lineTo(0,900);ctx.fill();
 ctx.fillStyle="#e2ebed";ctx.beginPath();ctx.ellipse(470,760,350,46,0,0,Math.PI*2);ctx.fill();
 // tiny lanterns
 for(const [x,y] of [[330,648],[710,660],[205,675]]){ctx.fillStyle="#e7b96f";ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fill();ctx.globalAlpha=.16;ctx.beginPath();ctx.arc(x,y,20,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}
}
function draw(t){
 ctx.clearRect(0,0,S,S);
 const sky=ctx.createLinearGradient(0,0,0,900);sky.addColorStop(0,"#172b50");sky.addColorStop(.55,"#355a85");sky.addColorStop(1,"#819bb2");ctx.fillStyle=sky;ctx.fillRect(0,0,S,S);
 if(state.night){
   // Moon halo
   const halo=ctx.createRadialGradient(270,245,5,270,245,105);halo.addColorStop(0,"#fff5d9aa");halo.addColorStop(1,"#fff5d900");ctx.fillStyle=halo;ctx.fillRect(150,125,240,240);
   ctx.fillStyle="#fff3d0";ctx.beginPath();ctx.arc(270,245,35,0,Math.PI*2);ctx.fill();
   for(let i=0;i<58;i++){let x=(i*137+53)%780+60,y=(i*83+29)%380+65;ctx.globalAlpha=.25+(i%5)*.12;ctx.fillStyle="#fff";ctx.fillRect(x,y,(i%7===0)?3:2,(i%7===0)?3:2);}ctx.globalAlpha=1;
 }
 // Atmospheric ribbon / aurora-like haze
 ctx.save();ctx.globalAlpha=.16;ctx.fillStyle="#a6c8dc";ctx.beginPath();ctx.moveTo(0,310);ctx.quadraticCurveTo(300,180,900,270);ctx.lineTo(900,350);ctx.quadraticCurveTo(400,255,0,390);ctx.closePath();ctx.fill();ctx.restore();
 village();
 // Snow resting on the ground, plus little drifts along roof line
 ctx.fillStyle="#f9fbf8";ctx.beginPath();ctx.ellipse(450,765,460,Math.max(18,22+state.snow*.6),0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle="#fff";ctx.beginPath();ctx.ellipse(470,565,95+state.roofSnow*.2,Math.max(4,7+state.roofSnow*.08),-.08,0,Math.PI*2);ctx.fill();
 // Particles
 for(const f of state.flakes){ctx.globalAlpha=f.a;ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(f.x,f.y,f.size,0,Math.PI*2);ctx.fill();if(f.size>3.4){ctx.strokeStyle="#fff";ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(f.x-f.size*1.5,f.y);ctx.lineTo(f.x+f.size*1.5,f.y);ctx.moveTo(f.x,f.y-f.size*1.5);ctx.lineTo(f.x,f.y+f.size*1.5);ctx.stroke();}}
 ctx.globalAlpha=1;
 if(state.glass){
   const edge=ctx.createRadialGradient(420,370,270,450,450,455);edge.addColorStop(.70,"#d9f4ff00");edge.addColorStop(.92,"#d9f4ff18");edge.addColorStop(1,"#e9f8ff70");ctx.fillStyle=edge;ctx.fillRect(0,0,S,S);
   ctx.strokeStyle="#e8f6ff9a";ctx.lineWidth=3;ctx.beginPath();ctx.arc(C,C,R-4,0,Math.PI*2);ctx.stroke();
 }
}
let previous=performance.now(),lastHud=0,started=previous;
function tick(now){
 const dt=Math.min(2.2,(now-previous)/16.67);previous=now;const t=(now-started)/1000;
 const ax=Math.sin(state.tiltX)*.42,ay=.12+Math.sin(state.tiltY)*.4;
 state.shakePower*=Math.pow(.94,dt);
 for(const f of state.flakes){
   if(f.settled)continue;
   f.vx+=(ax+Math.sin(t*1.7+f.y*.018)*.035)*dt;f.vy+=ay*dt;
   f.vx*=Math.pow(.994,dt);f.vy*=Math.pow(.998,dt);
   // A small eddy in the middle keeps the snow swirling instead of dropping like rain.
   const dx=f.x-C,dy=f.y-C,d=Math.max(1,Math.hypot(dx,dy));
   if(state.shakePower>.025){f.vx+=(-dy/d)*state.shakePower*.19*dt;f.vy+=(dx/d)*state.shakePower*.11*dt;}
   f.x+=f.vx*dt;f.y+=f.vy*dt;
   const bx=f.x-C,by=f.y-C,dist=Math.hypot(bx,by),limit=R-13;
   if(dist>limit){const nx=bx/dist,ny=by/dist,dot=f.vx*nx+f.vy*ny;f.x=C+nx*limit;f.y=C+ny*limit;f.vx=(f.vx-2*dot*nx)*.72;f.vy=(f.vy-2*dot*ny)*.72;}
   // Snow settles on the landscape and slowly builds the blanket.
   if(f.y>675&&Math.abs(f.vy)<1.7&&Math.random()<.055){f.settled=true;state.snow=Math.min(100,state.snow+.045);state.roofSnow=Math.min(100,state.roofSnow+.025);state.treeSnow=Math.min(100,state.treeSnow+.02);}
   if(f.y>880){f.y=880;f.vy*=-.35;}
 }
 // Keep a healthy but bounded particle count on mobile.
 if(state.flakes.length>1100)state.flakes=state.flakes.filter((f,i)=>i%2===0||!f.settled);
 if(now-lastHud>220){$("snowAmount").textContent=Math.round(state.snow)+"%";$("snowProgress").style.width=state.snow+"%";lastHud=now;}
 draw(t);requestAnimationFrame(tick);
}
$("shakeButton").addEventListener("click",()=>burst(1.15));
$("globe").addEventListener("dblclick",()=>burst(1.3));
$("snowButton").addEventListener("click",()=>{for(let i=0;i<120+state.density*85;i++)addFlake(rand(70,830),rand(70,430),rand(-1,1),rand(-.5,2));setStatus("Fresh snow is drifting down");});
$("resetButton").addEventListener("click",()=>{state.flakes=[];state.snow=state.roofSnow=state.treeSnow=0;state.tiltX=state.tiltY=0;seedSnow(130);$("snowAmount").textContent="0%";$("snowProgress").style.width="0%";setStatus("The snow has settled");});
$("density").addEventListener("input",e=>{state.density=+e.target.value;$("densityValue").textContent=["","Very gentle","Light","Medium","Heavy","Blizzard"][state.density];});
let pointer=null,lastPoint=null,lastPointerTime=0;
canvas.addEventListener("pointerdown",e=>{pointer=e.pointerId;lastPoint={x:e.clientX,y:e.clientY};lastPointerTime=performance.now();canvas.setPointerCapture(pointer);});
canvas.addEventListener("pointermove",e=>{if(pointer!==e.pointerId)return;let dx=e.clientX-lastPoint.x,dy=e.clientY-lastPoint.y,now=performance.now(),speed=Math.hypot(dx,dy)/Math.max(1,now-lastPointerTime);state.tiltX=Math.max(-1.4,Math.min(1.4,state.tiltX+dx*.009));state.tiltY=Math.max(-1.4,Math.min(1.4,state.tiltY+dy*.009));if(speed>.9)burst(Math.min(1.25,speed*.22));lastPoint={x:e.clientX,y:e.clientY};lastPointerTime=now;});
function endPointer(){pointer=null;lastPoint=null;}canvas.addEventListener("pointerup",endPointer);canvas.addEventListener("pointercancel",endPointer);

$("motionButton").addEventListener("click",async()=>{
 try{
   if(!("DeviceOrientationEvent" in window)&&!("DeviceMotionEvent" in window))throw new Error("Motion sensors aren't available here.");
   if(typeof DeviceMotionEvent!=="undefined"&&typeof DeviceMotionEvent.requestPermission==="function"){const p=await DeviceMotionEvent.requestPermission();if(p!=="granted")throw new Error("Motion permission wasn't granted.");}
   if(typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission==="function"){const p=await DeviceOrientationEvent.requestPermission();if(p!=="granted")throw new Error("Tilt permission wasn't granted.");}
   window.addEventListener("deviceorientation",e=>{if(e.gamma!==null)state.tiltX=Math.max(-1.4,Math.min(1.4,e.gamma/38));if(e.beta!==null)state.tiltY=Math.max(-1.4,Math.min(1.4,(e.beta-35)/40));});
   let lastShake=0,baseline=null;
   window.addEventListener("devicemotion",e=>{let a=e.acceleration||e.accelerationIncludingGravity;if(!a)return;let mag=Math.hypot(a.x||0,a.y||0,a.z||0);if(baseline===null)baseline=mag;let impulse=Math.abs(mag-baseline);baseline=baseline*.85+mag*.15;if(impulse>10&&Date.now()-lastShake>650){burst(Math.min(1.7,.8+impulse/28));lastShake=Date.now();}});
   $("motionButton").textContent="✓ Phone motion enabled";setStatus("Move your phone to swirl the snow");
 }catch(err){setStatus(err.message);$("musicStatus").textContent=err.message;}
});
$("nightToggle").addEventListener("change",e=>state.night=e.target.checked);
$("glassToggle").addEventListener("change",e=>state.glass=e.target.checked);

// Original music-box phrase: celesta-like plucks, a soft bell overtone and a faint mechanical tick.
const melody=[659.25,783.99,987.77,783.99,698.46,880,1046.5,880,783.99,698.46,659.25,587.33,659.25,783.99,880,783.99,698.46,659.25,587.33,523.25,587.33,659.25,783.99,659.25];
const durations=[.42,.42,.72,.42,.42,.42,.78,.42,.42,.42,.68,.42,.42,.42,.68,.42,.42,.42,.68,.42,.42,.42,.72,.9];
function audio(){if(!state.audio){let AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error("Audio isn't supported in this browser.");state.audio=new AC();}return state.audio;}
function pluck(freq,when,dur){
 const ac=audio(),master=ac.createGain();master.gain.setValueAtTime(.0001,when);master.gain.exponentialRampToValueAtTime(.13,when+.012);master.gain.exponentialRampToValueAtTime(.0001,when+dur);
 const body=ac.createBiquadFilter();body.type="lowpass";body.frequency.setValueAtTime(2800,when);
 const fundamental=ac.createOscillator();fundamental.type="sine";fundamental.frequency.setValueAtTime(freq,when);
 const overtone=ac.createOscillator();overtone.type="sine";overtone.frequency.setValueAtTime(freq*2.76,when);
 const overtoneGain=ac.createGain();overtoneGain.gain.value=.16;
 fundamental.connect(body);overtone.connect(overtoneGain);overtoneGain.connect(body);body.connect(master);master.connect(ac.destination);
 fundamental.start(when);overtone.start(when);fundamental.stop(when+dur+.03);overtone.stop(when+dur+.03);
}
function updateSpring(){$("springProgress").style.width=state.spring+"%";$("springLabel").textContent=state.spring?`Spring tension ${Math.round(state.spring)}%`:"Spring unwound";$("playButton").disabled=state.spring<4;}
function wind(){
 state.spring=Math.min(100,state.spring+25);updateSpring();
 const key=$("windButton");key.classList.remove("turning");void key.offsetWidth;key.classList.add("turning");
 $("musicStatus").textContent=state.spring>=96?"The spring is fully wound. Ready when you are.":"The spring tightens with a tiny click…";
}
$("windButton").addEventListener("click",wind);$("windButtonAlt").addEventListener("click",wind);
$("playButton").addEventListener("click",async()=>{
 try{const ac=audio();await ac.resume();if(state.playing||state.spring<4)return;state.playing=true;$("playButton").disabled=true;$("stopButton").disabled=false;$("musicStatus").textContent="♫ A little winter waltz is playing…";
 const playNext=()=>{if(!state.playing)return;if(state.spring<=0){stopMusic();return;}let i=state.note++%melody.length,d=durations[i];pluck(melody[i],ac.currentTime,d);state.spring=Math.max(0,state.spring-(d*.95));updateSpring();state.timer=setTimeout(playNext,d*1000);};playNext();
 }catch(e){$("musicStatus").textContent=e.message;}
});
function stopMusic(){state.playing=false;clearTimeout(state.timer);$("stopButton").disabled=true;$("playButton").disabled=state.spring<4;$("musicStatus").textContent="The music box has come to rest.";}
$("stopButton").addEventListener("click",stopMusic);
$("shareButton").addEventListener("click",async()=>{try{if(navigator.share)await navigator.share({title:"Winter Memories — Snow Globe",text:"Come visit my little winter world.",url:location.href});else if(navigator.clipboard){await navigator.clipboard.writeText(location.href);setStatus("Link copied to clipboard!");}else setStatus("Copy this page address to share it.");}catch(e){if(e.name!=="AbortError")setStatus("Copy the page address to share it.");}});
let installPrompt=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("installButton").hidden=false;});
$("installButton").addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("installButton").hidden=true;});
if("serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost"))window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
seedSnow(170);updateSpring();requestAnimationFrame(tick);
})();