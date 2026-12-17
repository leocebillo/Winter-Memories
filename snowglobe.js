(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const canvas = $("snowCanvas"), ctx = canvas.getContext("2d");
  const W = 720, H = 720, cx = 360, cy = 360, R = 350;
  const state = { flakes: [], density: 2, tiltX: 0, tiltY: 0, dragging: false,
    ballerina: true, night: true, glass: true, accumulation: 0, roofSnow: 0,
    treeSnow: 0, spring: 0, playing: false, noteIndex: 0, audio: null, timer: null };
  const rand = (a,b) => a + Math.random() * (b-a);
  const status = message => $("statusText").textContent = message;

  function spawn(count, impulse=false) {
    for (let i=0;i<count;i++) {
      const angle=rand(0,Math.PI*2), radius=Math.sqrt(Math.random())*R*.91;
      state.flakes.push({x:cx+Math.cos(angle)*radius,y:cy+Math.sin(angle)*radius,
        vx:rand(-.55,.55)+(impulse?rand(-6,6):0),vy:rand(-1.1,1)+(impulse?rand(-8,3):0),
        size:rand(1.3,4),alpha:rand(.5,1),settled:false});
    }
  }
  function tree(x,y,s) {
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    ctx.fillStyle="#25443e";ctx.beginPath();ctx.moveTo(0,-72);ctx.lineTo(-39,-7);ctx.lineTo(-20,-12);ctx.lineTo(-49,34);ctx.lineTo(-21,27);ctx.lineTo(-31,57);ctx.lineTo(31,57);ctx.lineTo(21,27);ctx.lineTo(49,34);ctx.lineTo(20,-12);ctx.lineTo(39,-7);ctx.closePath();ctx.fill();
    ctx.fillStyle="#dbe8e5";ctx.beginPath();ctx.moveTo(0,-72);ctx.lineTo(-18,-37);ctx.lineTo(-5,-43);ctx.lineTo(0,-30);ctx.lineTo(8,-42);ctx.lineTo(20,-7);ctx.lineTo(7,-14);ctx.lineTo(0,-5);ctx.lineTo(-9,-15);ctx.closePath();ctx.fill();
    ctx.fillStyle="#674b3d";ctx.fillRect(-5,53,10,18);
    ctx.fillStyle="#f4f7f0";ctx.beginPath();ctx.ellipse(0,-2,Math.max(0,state.treeSnow*34),4,0,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }
  function cabin() {
    ctx.save();ctx.translate(360,475);
    ctx.fillStyle="#825849";ctx.fillRect(-70,-48,140,103);
    ctx.fillStyle="#4d3734";ctx.beginPath();ctx.moveTo(-90,-47);ctx.lineTo(0,-122);ctx.lineTo(90,-47);ctx.closePath();ctx.fill();
    ctx.fillStyle="#e7efeb";ctx.beginPath();ctx.moveTo(-90,-47);ctx.lineTo(0,-122);ctx.lineTo(90,-47);ctx.lineTo(66,-53);ctx.lineTo(0,-108);ctx.lineTo(-67,-53);ctx.closePath();ctx.fill();
    ctx.fillStyle="#f5c98a";ctx.fillRect(-48,-20,29,33);ctx.fillRect(19,-20,29,33);
    ctx.strokeStyle="#63463a";ctx.lineWidth=4;ctx.strokeRect(-48,-20,29,33);ctx.strokeRect(19,-20,29,33);
    ctx.fillStyle="#5d4035";ctx.fillRect(-12,4,24,51);
    ctx.fillStyle="#dbe8e7";ctx.fillRect(47,-105,16,49);
    ctx.fillStyle="#f5f7f2";ctx.beginPath();ctx.ellipse(0,56,130,18,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#fff";ctx.beginPath();ctx.ellipse(0,-48,70+state.roofSnow*.2,5,0,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }
  function ballerina(t) {
    if(!state.ballerina)return;
    ctx.save();ctx.translate(355,370);ctx.rotate(Math.sin(t*.7)*.055);
    ctx.rotate(state.playing?t*1.25:Math.sin(t*.2)*.13);
    ctx.fillStyle="#c2a77f";ctx.beginPath();ctx.ellipse(0,89,54,9,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#f1d7d3";
    for(let i=0;i<7;i++){const a=i*Math.PI*2/7;ctx.beginPath();ctx.ellipse(Math.cos(a)*24,36+Math.sin(a)*7,13,7,a,0,Math.PI*2);ctx.fill();}
    ctx.strokeStyle="#ead3c8";ctx.lineWidth=5;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(0,20);ctx.lineTo(0,-29);ctx.stroke();
    ctx.fillStyle="#e8c4b5";ctx.beginPath();ctx.arc(0,-43,12,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#59423e";ctx.beginPath();ctx.arc(0,-48,13,Math.PI,Math.PI*2);ctx.fill();
    ctx.strokeStyle="#e8c7b8";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,-24);ctx.quadraticCurveTo(-26,-50,-45,-42);ctx.moveTo(0,-24);ctx.quadraticCurveTo(30,-60,42,-67);ctx.moveTo(0,20);ctx.lineTo(-14,67);ctx.moveTo(0,20);ctx.lineTo(17,68);ctx.stroke();
    ctx.fillStyle="#f2d9d4";ctx.beginPath();ctx.ellipse(0,5,32,10,0,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }
  function draw(t) {
    ctx.clearRect(0,0,W,H);
    const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,"#182e46");sky.addColorStop(.57,"#668591");sky.addColorStop(1,"#dce8e4");
    ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
    if(state.night) {
      ctx.fillStyle="#f4e8ce";ctx.beginPath();ctx.arc(500,170,34,0,Math.PI*2);ctx.fill();
      ctx.fillStyle="#fff";for(let i=0;i<35;i++){ctx.globalAlpha=.25+(i%4)*.13;ctx.fillRect((i*97+23)%560+80,(i*71+31)%205+75,2,2);}ctx.globalAlpha=1;
    }
    ctx.fillStyle="#cbdcda";ctx.beginPath();ctx.moveTo(0,420);ctx.quadraticCurveTo(160,320,280,410);ctx.quadraticCurveTo(450,310,720,430);ctx.lineTo(720,720);ctx.lineTo(0,720);ctx.fill();
    ctx.fillStyle="#edf2ed";ctx.beginPath();ctx.ellipse(360,565,330,125,0,0,Math.PI*2);ctx.fill();
    tree(155,458,.88);tree(545,460,.92);tree(90,500,.58);tree(625,500,.58);
    cabin();ballerina(t);
    ctx.fillStyle="#f8faf6";ctx.beginPath();ctx.ellipse(360,580,330,18+state.accumulation*.18,0,0,Math.PI*2);ctx.fill();
    for(const f of state.flakes) {
      ctx.globalAlpha=f.alpha;ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(f.x,f.y,f.size,0,Math.PI*2);ctx.fill();
      if(f.size>2.8){ctx.strokeStyle="#fff";ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(f.x-f.size*1.5,f.y);ctx.lineTo(f.x+f.size*1.5,f.y);ctx.moveTo(f.x,f.y-f.size*1.5);ctx.lineTo(f.x,f.y+f.size*1.5);ctx.stroke();}
    }
    ctx.globalAlpha=1;
    if(state.glass) {
      const edge=ctx.createRadialGradient(350,310,190,360,360,355);edge.addColorStop(.72,"#d5f4ff00");edge.addColorStop(.94,"#e0f5ff24");edge.addColorStop(1,"#effaff80");
      ctx.fillStyle=edge;ctx.fillRect(0,0,W,H);
      ctx.strokeStyle="#e9f8ff9c";ctx.lineWidth=4;ctx.beginPath();ctx.arc(cx,cy,R-3,0,Math.PI*2);ctx.stroke();
      ctx.strokeStyle="#ffffff72";ctx.lineWidth=11;ctx.beginPath();ctx.ellipse(245,190,105,37,-.7,Math.PI,Math.PI*1.8);ctx.stroke();
      ctx.strokeStyle="#ffffff32";ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(485,440,29,92,.2,-1.1,.4);ctx.stroke();
    }
  }
  let start=performance.now(),previous=start,lastHud=0;
  function frame(now) {
    const dt=Math.min((now-previous)/16.67,2);previous=now;const t=(now-start)/1000;
    const gx=Math.sin(state.tiltX)*.32,gy=.09+Math.sin(state.tiltY)*.32;
    for(const f of state.flakes) {
      if(f.settled)continue;
      f.vx+=gx*dt;f.vy+=gy*dt;f.vx+=Math.sin(t*1.5+f.y*.02)*.014*dt;
      f.vx*=Math.pow(.992,dt);f.vy*=Math.pow(.997,dt);f.x+=f.vx*dt;f.y+=f.vy*dt;
      const dx=f.x-cx,dy=f.y-cy,d=Math.hypot(dx,dy),limit=R-8;
      if(d>limit){const nx=dx/d,ny=dy/d,dot=f.vx*nx+f.vy*ny;f.x=cx+nx*limit;f.y=cy+ny*limit;f.vx=(f.vx-2*dot*nx)*.62;f.vy=(f.vy-2*dot*ny)*.62;}
      if(f.y>540&&Math.abs(f.vy)<.85&&Math.random()<.045){f.settled=true;state.accumulation=Math.min(100,state.accumulation+.035);state.roofSnow=Math.min(100,state.roofSnow+.04);state.treeSnow=Math.min(1,state.treeSnow+.00035);}
    }
    state.flakes=state.flakes.filter(f=>f.y<710);
    if(now-lastHud>250){$("snowAmount").textContent=Math.round(state.accumulation)+"%";$("snowProgress").style.width=state.accumulation+"%";$("statusText").textContent=state.flakes.length>260?"A little snowstorm is passing through":"A quiet winter evening";lastHud=now;}
    draw(t);requestAnimationFrame(frame);
  }
  function shake(count=240){spawn(count,true);status("A flurry of winter magic!");}
  $("shakeButton").addEventListener("click",()=>shake(260));
  $("snowButton").addEventListener("click",()=>{spawn(100+state.density*65);status("Fresh snow is falling");});
  $("resetButton").addEventListener("click",()=>{state.flakes=[];state.accumulation=state.roofSnow=state.treeSnow=0;state.tiltX=state.tiltY=0;spawn(150);status("A fresh winter evening");$("snowAmount").textContent="0%";$("snowProgress").style.width="0%";});
  $("density").addEventListener("input",e=>{state.density=Number(e.target.value);$("densityValue").textContent=["","Very gentle","Light","Medium","Heavy","Blizzard"][state.density];});
  canvasPointerSetup();
  function canvasPointerSetup(){
    let lastX=0,lastY=0,lastMove=0;
    canvas.addEventListener("pointerdown",e=>{state.dragging=true;canvas.setPointerCapture(e.pointerId);lastX=e.clientX;lastY=e.clientY;lastMove=performance.now();});
    canvas.addEventListener("pointermove",e=>{if(!state.dragging)return;const rect=canvas.getBoundingClientRect(),dx=(e.clientX-lastX)/rect.width,dy=(e.clientY-lastY)/rect.height,now=performance.now();state.tiltX=Math.max(-1.3,Math.min(1.3,state.tiltX+dx*5));state.tiltY=Math.max(-1.3,Math.min(1.3,state.tiltY+dy*5));const speed=Math.hypot(dx,dy)/Math.max(1,now-lastMove);if(speed>.10)spawn(5,true);lastX=e.clientX;lastY=e.clientY;lastMove=now;});
    const release=()=>state.dragging=false;canvas.addEventListener("pointerup",release);canvas.addEventListener("pointercancel",release);
  }
  $("motionButton").addEventListener("click",async()=>{
    try {
      if(!("DeviceOrientationEvent" in window))throw new Error("Device tilt isn't available in this browser.");
      if(typeof DeviceOrientationEvent.requestPermission==="function"&&await DeviceOrientationEvent.requestPermission()!=="granted")throw new Error("Motion permission wasn't granted.");
      window.addEventListener("deviceorientation",e=>{if(e.gamma!==null)state.tiltX=Math.max(-1.3,Math.min(1.3,e.gamma/42));if(e.beta!==null)state.tiltY=Math.max(-1.3,Math.min(1.3,(e.beta-40)/45));});
      let lastShake=0;
      if("DeviceMotionEvent" in window)window.addEventListener("devicemotion",e=>{const a=e.accelerationIncludingGravity;if(a&&Math.hypot(a.x||0,a.y||0,a.z||0)>24&&Date.now()-lastShake>900){shake(260);lastShake=Date.now();}});
      $("motionButton").textContent="✓ Device tilt enabled";status("Tilt your phone to move the snow");
    } catch(err){status(err.message);}
  });
  $("ballerinaToggle").addEventListener("change",e=>state.ballerina=e.target.checked);
  $("nightToggle").addEventListener("change",e=>state.night=e.target.checked);
  $("glassToggle").addEventListener("change",e=>state.glass=e.target.checked);

  const melody=[523.25,659.25,783.99,659.25,587.33,698.46,783.99,880,783.99,698.46,659.25,587.33,523.25,587.33,659.25,523.25];
  function audioContext(){if(!state.audio){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw new Error("Audio isn't supported by this browser.");state.audio=new AC();}return state.audio;}
  function playNote(freq,time){
    const a=audioContext(),osc=a.createOscillator(),gain=a.createGain(),filter=a.createBiquadFilter();
    osc.type="sine";osc.frequency.value=freq;filter.type="lowpass";filter.frequency.value=1900;
    gain.gain.setValueAtTime(.0001,time);gain.gain.exponentialRampToValueAtTime(.10,time+.03);gain.gain.exponentialRampToValueAtTime(.0001,time+.72);
    osc.connect(filter);filter.connect(gain);gain.connect(a.destination);osc.start(time);osc.stop(time+.74);
  }
  function updateSpring(){ $("springProgress").style.width=state.spring+"%";$("springLabel").textContent=state.spring?`Spring tension ${Math.round(state.spring)}%`:"Spring unwound";$("playButton").disabled=state.spring<5; }
  $("windButton").addEventListener("click",()=>{state.spring=Math.min(100,state.spring+25);updateSpring();$("musicStatus").textContent="The little spring is wound and ready.";});
  $("playButton").addEventListener("click",async()=>{
    try{
      await audioContext().resume();if(state.playing)return;state.playing=true;$("playButton").disabled=true;$("stopButton").disabled=false;$("musicStatus").textContent="♫ The ballerina is dancing...";
      const next=()=>{if(!state.playing)return;if(state.spring<=0){stopMusic();return;}playNote(melody[state.noteIndex++%melody.length],state.audio.currentTime);state.spring=Math.max(0,state.spring-1.55);updateSpring();state.timer=setTimeout(next,440);};next();
    }catch(err){$("musicStatus").textContent=err.message;}
  });
  function stopMusic(){state.playing=false;clearTimeout(state.timer);$("stopButton").disabled=true;$("playButton").disabled=state.spring<5;$("musicStatus").textContent="The music box has stopped.";}
  $("stopButton").addEventListener("click",stopMusic);

  $("shareButton").addEventListener("click",async()=>{
    const data={title:"Winter Memories — Snow Globe",text:"Come visit my little winter world.",url:location.href};
    try{if(navigator.share)await navigator.share(data);else if(navigator.clipboard){await navigator.clipboard.writeText(location.href);status("Link copied to clipboard!");}else status("Copy this page's address to share it.");}
    catch(err){if(err.name!=="AbortError")status("You can copy the page address to share it.");}
  });
  let installPrompt=null;
  window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("installButton").hidden=false;});
  $("installButton").addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("installButton").hidden=true;});
  if("serviceWorker" in navigator && (location.protocol==="https:"||location.hostname==="localhost"))window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
  spawn(155);updateSpring();requestAnimationFrame(frame);
})();