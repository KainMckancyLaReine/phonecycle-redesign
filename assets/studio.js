/** PhoneCycle / KM-DEV — real-asset product experience. 
 * Native phone geometry with photographic textures; a separate isometric world and per-section choreography. */
const isEn=document.documentElement.lang==='en';
const msg=(nl       ,en       )=>isEn?en:nl;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(n       )=>Math.max(0,Math.min(1,n));
const smooth=(n       )=>{n=clamp(n);return n*n*(3-2*n)};
const lerp=(a       ,b       ,t       )=>a+(b-a)*t;
/** Native KM-DEV handset. Product photography is mapped onto independently built 3D geometry. */
async function nativePhones(){
 const hosts=[...document.querySelectorAll             ('[data-native-phone]')];if(!hosts.length)return;
 let three                       ;
 for(const host of hosts){
  const photo=host.querySelector             ('.photo-device') ,canvas=host.querySelector                   ('canvas') ;
  const front=host.querySelector                  ('.device-front') ,rear=host.querySelector                  ('.device-rear') ;
  let yaw=Math.PI-.32,pitch=.075,targetYaw=yaw,targetPitch=pitch,active=false,lastX=0,lastY=0,raf=0,visible=true,lastFrame=0,resumeAt=0,paused=reduced;
  let renderer    ,scene    ,camera    ,phone    ,resize3d         =()=>{};
  const control=host.querySelector                   ('.rotation-control') ;
  const updateControl=()=>{control.setAttribute('aria-pressed',String(paused));control.setAttribute('aria-label',paused?msg('Automatisch draaien starten','Start automatic rotation'):msg('Automatisch draaien pauzeren','Pause automatic rotation'));control.innerHTML=paused?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M8 5 19 12 8 19V5Z"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg>';};
  updateControl();
  const update=(now       )=>{
   raf=0;if(!visible||document.hidden){lastFrame=0;return;}
   const dt=lastFrame?Math.min(.05,(now-lastFrame)/1000):0;lastFrame=now;
   const auto=!paused&&!active&&now>=resumeAt;
   if(auto){targetYaw-=dt*.235;targetPitch+=(.075-targetPitch)*.025}
   const ease=reduced?1:1-Math.pow(.82,Math.max(1,dt*60));
   yaw+=(targetYaw-yaw)*ease;pitch+=(targetPitch-pitch)*ease;
   // Keep angles numerically stable during long sessions.
   if(Math.abs(yaw)>Math.PI*4){const turns=Math.trunc(yaw/(Math.PI*2))*Math.PI*2;yaw-=turns;targetYaw-=turns}
   photo.style.transform='rotateX('+(-pitch)+'rad) rotateY('+yaw+'rad)';
   if(phone&&renderer){phone.rotation.set(pitch,yaw,0,'YXZ');renderer.render(scene,camera)}
   const moving=Math.abs(targetYaw-yaw)+Math.abs(targetPitch-pitch)>.001;
   if(visible&&(moving||(!paused&&!document.hidden)))raf=requestAnimationFrame(update);else lastFrame=0;
  };
  const render=()=>{if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(update)};
  const hold=()=>{resumeAt=performance.now()+4500};
  const turn=(dx       ,dy       )=>{hold();targetYaw+=dx;targetPitch=Math.max(-.75,Math.min(.75,targetPitch+dy));render()};
  control.addEventListener('pointerdown',e=>e.stopPropagation());
  control.addEventListener('click',e=>{e.stopPropagation();paused=!paused;resumeAt=0;updateControl();render()});
  host.addEventListener('pointerdown',e=>{if(e.button!==0||(e.target           ).closest('.rotation-control'))return;active=true;hold();lastX=e.clientX;lastY=e.clientY;host.setPointerCapture(e.pointerId);host.classList.add('grabbing')});
  host.addEventListener('pointermove',e=>{if(!active)return;turn((e.clientX-lastX)*.013,(e.clientY-lastY)*.008);lastX=e.clientX;lastY=e.clientY});
  const end=()=>{if(active)hold();active=false;host.classList.remove('grabbing');render()};host.addEventListener('pointerup',end);host.addEventListener('pointercancel',end);host.addEventListener('lostpointercapture',end);
  host.addEventListener('keydown',e=>{if(e.target!==host||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;e.preventDefault();hold();if(e.key==='Home'){targetYaw=Math.PI-.32;targetPitch=.075;render()}else turn(e.key==='ArrowRight'?.32:e.key==='ArrowLeft'?-.32:0,e.key==='ArrowDown'?.17:e.key==='ArrowUp'?-.17:0)});
  const obs=new IntersectionObserver(es=>{visible=!!es[0]?.isIntersecting;if(visible)render();else{cancelAnimationFrame(raf);raf=0;lastFrame=0}},{rootMargin:'100px'});obs.observe(host);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;lastFrame=0}else render()});render();
  try{
   // Native Three.js is optional at runtime. The two-sided photographic turntable remains usable without WebGL.
   const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'});if(!context)continue;
   const T=await(three??=import('https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.min.js'));
   renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true,powerPreference:'high-performance'});
   renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setClearColor(0x000000,0);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.NoToneMapping;
   scene=new T.Scene();camera=new T.PerspectiveCamera(33,1,.1,70);camera.position.set(0,.1,7.5);camera.lookAt(0,0,0);
   scene.add(new T.HemisphereLight(0xfff8f6,0x42343b,2.1));
   for(const [color,int,x,y,z] of [[0xffe6d9,3.8,4,7,5],[0x9fe5ee,2.5,-4,1,-2],[0xffffff,1.8,0,-6,5]]){
    const l=new T.DirectionalLight(color,int);l.position.set(x,y,z);scene.add(l)
   }
   phone=new T.Group();scene.add(phone);
   const W=1.51,H=3.14,D=.125,R=.255;
   function rounded(w       ,h       ,r       ){const s=new T.Shape(),x=-w/2,y=-h/2;
    s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
   const geometry=new T.ExtrudeGeometry(rounded(W-.028,H-.028,R),{depth:D-.035,bevelEnabled:true,bevelThickness:.018,bevelSize:.014,bevelSegments:5,curveSegments:26,steps:1});geometry.translate(0,0,-(D-.035)/2);
   const metal=new T.MeshStandardMaterial({color:0x653a49,metalness:.76,roughness:.27});phone.add(new T.Mesh(geometry,metal));
   const loader=new T.TextureLoader();const [screenTex,rearTex]=await Promise.all([loader.loadAsync(front.src),loader.loadAsync(rear.src)]);for(const tx of [screenTex,rearTex]){tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());tx.needsUpdate=true}
   const photographic=(tex    )=>new T.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.3,side:T.FrontSide});
   function roundedFace(w       ,h       ,r       ){const g=new T.ShapeGeometry(rounded(w,h,r),36);const a=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<a.count;i++)uv.setXY(i,a.getX(i)/w+.5,a.getY(i)/h+.5);uv.needsUpdate=true;return g}
   const plane=roundedFace(W,H,R);
   const screen=new T.Mesh(plane,photographic(screenTex));screen.position.z=D/2+.006;phone.add(screen);
   const back=new T.Mesh(plane,photographic(rearTex));back.rotation.y=Math.PI;back.position.z=-D/2-.006;phone.add(back);
   // Raised camera plateau uses the very same photographic detail, aligned with the rear surface.
   const plateW=W*.89,plateH=H*.25,plateY=H*.349;
   const plateGeo=new T.ExtrudeGeometry(rounded(plateW-.025,plateH-.025,.17),{depth:.056,bevelEnabled:true,bevelThickness:.012,bevelSize:.012,bevelSegments:6,curveSegments:32});plateGeo.translate(0,0,-.028);
   const plate=new T.Mesh(plateGeo,new T.MeshStandardMaterial({color:0x754350,metalness:.53,roughness:.35}));plate.position.set(0,plateY,-D/2-.035);phone.add(plate);
   function patch(texture    ,x       ,y       ,w       ,h       ){const t=texture.clone();t.repeat.set(w,h);t.offset.set(x,1-y-h);t.needsUpdate=true;return t}
   const bump=new T.Mesh(roundedFace(plateW,plateH,.182),photographic(patch(rearTex,.055,.026,.89,.25)));
   bump.rotation.y=Math.PI;bump.position.set(0,plateY,-D/2-.074);phone.add(bump);
   // Three separate protruding lens rings, with photographic glass on each lens surface.
   for(const [u,v,r] of [[.186,.088,.105],[.419,.149,.106],[.187,.205,.107]]){
    const rr=W*r;const x=(.5-u)*W,y=(.5-v)*H;
    const ring=new T.Mesh(new T.CylinderGeometry(rr,rr+.007,.042,64),new T.MeshStandardMaterial({color:0x39212c,roughness:.18,metalness:.8}));
    ring.rotation.x=Math.PI/2;ring.position.set(x,y,-D/2-.088);phone.add(ring);
    const disc=new T.Mesh(new T.CircleGeometry(rr*.95,64),photographic(patch(rearTex,u-r,v-r*W/H,r*2,r*2*W/H)));
    disc.rotation.y=Math.PI;disc.position.set(x,y,-D/2-.113);phone.add(disc)
   }
   // Side details including the power and volume buttons.
   const buttonMat=new T.MeshStandardMaterial({color:0x855162,metalness:.7,roughness:.33});
   for(const [side,y,h] of [[1,.31,.38],[-1,.61,.22],[-1,.21,.23],[-1,.97,.13]]){
    const b=new T.Mesh(new T.CapsuleGeometry(.017,h-.034,6,12),buttonMat);b.scale.z=1.65;b.position.set(side*(W/2+.004),y,0);phone.add(b)
   }
   resize3d=()=>{const r=host.getBoundingClientRect();if(!renderer||!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.position.z=camera.aspect<.82?8.7:7.45;camera.updateProjectionMatrix();render()};
   const ro=new ResizeObserver(resize3d);ro.observe(host);resize3d();render();host.classList.add('native-ready');canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();host.classList.remove('native-ready');renderer=undefined});
   addEventListener('pagehide',()=>{ro.disconnect();obs.disconnect();renderer?.dispose()},{once:true})
  }catch{host.classList.remove('native-ready')}
 }
}
/** Exact, licensed iPhone 12 teardown via the official Sketchfab Viewer API.
 * The stage remains stable while the model loads. The local poster is always available. */
function teardown(){
 const host=document.querySelector             ('[data-teardown]');if(!host)return;
 const frame=host.querySelector                   ('.teardown-viewer') ,control=host.querySelector                   ('.teardown-toggle') ,status=host.querySelector             ('[data-teardown-status]') ;
 const uid=host.dataset.teardownId ;
 let api    ,ready=false,started=false,visible=false,paused=reduced,settled=false,loadTimer=0;
 const setStatus=(nl       ,en       )=>{status.textContent=msg(nl,en)};
 const updateControl=()=>{
  control.setAttribute('aria-pressed',String(paused));control.setAttribute('aria-label',paused?msg('Demontageanimatie starten','Play teardown animation'):msg('Demontageanimatie pauzeren','Pause teardown animation'));
  control.innerHTML=paused?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M8 5 19 12 8 19V5Z"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg>';
 };
 const sync=()=>{const stopped=paused||!visible||document.hidden;host.dataset.previewPaused=String(stopped);if(!ready||!api)return;try{if(stopped)api.pause();else api.play()}catch{}};
 const fallback=()=>{if(settled)return;settled=true;clearTimeout(loadTimer);host.dataset.teardownState='fallback';try{api?.pause();frame.src='about:blank'}catch{};frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;setStatus('Geanimeerde voorbeeldweergave. Bekijk het originele 3D-model via de link.','Animated preview. Open the original 3D model using the link.');sync()};
 const show=(configured        )=>{
  if(settled)return;settled=true;clearTimeout(loadTimer);ready=true;
  host.dataset.teardownState='ready';host.dataset.teardownConfigured=String(configured);
  frame.removeAttribute('aria-hidden');frame.tabIndex=0;control.hidden=false;updateControl();
  setStatus(configured?'Versnelde, doorlopende 3D-demontage':'3D-model geladen in de standaardweergave',configured?'Accelerated looping 3D teardown':'3D model loaded in standard playback');
  sync();
 };
 control.addEventListener('click',()=>{paused=!paused;updateControl();sync()});
 const configure=(viewer    )=>{
  if(settled)return;
  // getAnimations() supplies the clip duration in seconds. Aim for a ~5.5 second
  // cycle while guaranteeing a meaningful increase over the authored speed.
  viewer.pause();
  viewer.getAnimations((err    ,clips      )=>{
   if(settled)return;
   if(err||!clips?.length){show(false);return}
   const [animationId,,duration]=clips[0];
   const seconds=Number(duration);
   const speed=Number.isFinite(seconds)&&seconds>0?Math.max(1.8,Math.min(10,seconds/5.5)):3;
   viewer.setCurrentAnimationByUID(animationId,(selectionError    )=>{
    if(settled)return;
    if(selectionError){show(false);return}
    viewer.pause();
    viewer.setCycleMode('loopOne',(cycleError    )=>{
     if(settled)return;
     viewer.setSpeed(speed,(speedError    )=>{
      if(settled)return;
      if(!cycleError)host.dataset.teardownCycle='loopOne';
      if(!speedError){host.dataset.teardownSpeed=String(speed);if(Number.isFinite(seconds))host.dataset.teardownDuration=String(seconds/speed)}
      viewer.seekTo(0,()=>show(!cycleError&&!speedError));
     });
    });
   });
  });
 };
 const launch=()=>{
  if(started)return;started=true;host.dataset.teardownState='loading';control.hidden=false;updateControl();sync();
  loadTimer=window.setTimeout(fallback,32000);
  const initialize=()=>{
   if(settled)return;
   const Sketchfab=(window       ).Sketchfab;if(!Sketchfab){fallback();return}
   try{
    new Sketchfab('1.12.1',frame).init(uid,{
     autostart:1,camera:0,preload:0,animation_autoplay:0,autospin:0,
     annotations_visible:0,annotation_tooltip_visible:0,ui_animations:0,ui_help:0,ui_settings:0,ui_vr:0,ui_ar:0,ui_inspector:0,
     success:(viewer    )=>{if(settled)return;api=viewer;viewer.addEventListener('viewerready',()=>configure(viewer));viewer.start()},
     error:fallback
    });
   }catch{fallback()}
  };
  if((window       ).Sketchfab)initialize();
  else{
   const script=document.createElement('script');script.src='https://static.sketchfab.com/api/sketchfab-viewer-1.12.1.js';script.async=true;script.onload=initialize;script.onerror=fallback;document.head.append(script);
  }
 };
 const observer=new IntersectionObserver(entries=>{visible=!!entries[0]?.isIntersecting;if(visible)launch();sync()},{rootMargin:'100px'});
 observer.observe(host);document.addEventListener('visibilitychange',sync);
 addEventListener('pagehide',()=>{clearTimeout(loadTimer);observer.disconnect();try{api?.pause()}catch{}},{once:true});
}
/** Original isometric living-world diorama. Layered voxel geology, river, woodland, wind and clouds. */
                                                                                                                
function carbon(){
 document.querySelectorAll             ('[data-carbon]').forEach(section=>{
  const canvas=section.querySelector                   ('[data-carbon-canvas]') ,ctx=canvas.getContext('2d'),art=section.querySelector             ('.carbon-art') ,metric=section.querySelector             ('[data-carbon-value]') ;
  if(!ctx)return;
  let width=1,height=1,dpr=1,visible=false,raf=0,progress=0,entered=0,lastCount=-1;
  let seed=1277;function rand(){seed=(Math.imul(seed,1664525)+1013904223)|0;return(seed>>>0)/4294967296}
  const land        =[],trees                                                                     =[],grass                                            =[];
  const river=(x       ,z       )=>Math.abs(x-(1.4*Math.sin(z*.64)-.75))<.78;
  const N=7;
  const ground=(x       ,z       )=>river(x,z)?.04:Math.max(.18,.28+Math.sin(x*.67+z*.44)*.12+(Math.abs(x)>4.4?.28:0)+Math.max(0,(-z-3))*.11);
  for(let x=-N;x<=N;x++)for(let z=-N;z<=N;z++){
   const radius=Math.sqrt((x/7.6)**2+(z/7.2)**2);if(radius>1.02||radius>.91&&rand()<.16)continue;
   const wat=river(x,z),g=ground(x,z);
   land.push({x,z,y:-.88,h:g+.88,size:.997,top:wat?['#64c8c8','#5bbbbe','#72d3d0'][Math.floor(rand()*3)]:['#8fcc9a','#a7d6a0','#99ce93','#7dbd93','#b2d8a4'][Math.floor(rand()*5)],left:wat?'#6c9d9c':'#608b72',right:wat?'#4c8388':'#4b7869'});
   if(!wat&&rand()<.17&&radius<.91)trees.push({x,z,y:g,size:.48+rand()*.32,delay:rand()*.65,shade:Math.floor(rand()*3)});
   else if(!wat&&rand()<.3)grass.push({x:x+.18,z:z+.12,y:g,delay:rand()*.6});
  }
  const clouds=Array.from({length:6},(_,i)=>({x:-7+i*2.7,z:-7+(i%3)*1.3,y:3.7+(i%3)*.65,size:.68+rand()*.45,phase:rand()*8}));

  function resize(){const r=art.getBoundingClientRect();if(r.width<2||r.height<2)return;width=r.width;height=r.height;dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx .setTransform(dpr,0,0,dpr,0,0);draw(performance.now(),true)}
  function face(points           ,color       ,stroke        ){ctx .fillStyle=color;ctx .beginPath();for(let i=0;i<points.length;i++){const [x,y]=points[i];i?ctx .lineTo(x,y):ctx .moveTo(x,y)}ctx .closePath();ctx .fill();if(stroke){ctx .strokeStyle=stroke;ctx .lineWidth=.5;ctx .stroke()}}
  function draw(now       ,force=false){
   if(!visible&&!force)return;const tm=now/1000,r=section.getBoundingClientRect(),distance=Math.max(1,section.offsetHeight-innerHeight);
   let p=reduced?1:section.offsetHeight>innerHeight+120?clamp((-r.top+innerHeight*.17)/(distance+innerHeight*.17)):Math.max(clamp((innerHeight-r.top)/(innerHeight+r.height*.22)),entered?clamp((now-entered)/4500)*.9:0);
   progress=reduced?p:lerp(progress,p,.11);const eased=smooth(progress);
   const n=Math.round(70*smooth((progress+.10)/.82));if(n!==lastCount){lastCount=n;metric.textContent=String(n)}
   ctx .clearRect(0,0,width,height);
   const scale=Math.min(width/17.6,height/15.5)*(1+.06*eased),cx=width*.51,cy=height*.53+scale*.65;
   // Perspective subtly changes with scroll, never copies the original site's camera or terrain.
   const skew=.52+eased*.07;
   const project=(x       ,y       ,z       )         =>[cx+(x-z)*scale*.86,cy+(x+z)*scale*skew-y*scale];
   function cube(v      ){const d=v.size/2,x=v.x,z=v.z,y=v.y,h=v.h;
    const A=project(x-d,y+h,z-d),B=project(x+d,y+h,z-d),C=project(x+d,y+h,z+d),D=project(x-d,y+h,z+d);
    const b=project(x+d,y,z-d),c=project(x+d,y,z+d),d0=project(x-d,y,z+d);
    face([D,C,c,d0],v.left);face([B,C,c,b],v.right);face([A,B,C,D],v.top);
   }
   // Sky gradient, luminous sun and reflected atmospheric haze.
   const sky=ctx .createLinearGradient(0,0,0,height);sky.addColorStop(0,'#205766');sky.addColorStop(.58,'#87c6c1');sky.addColorStop(1,'#e1e9d8');ctx .fillStyle=sky;ctx .fillRect(0,0,width,height);
   const sunX=width*.73,sunY=height*.18;const glow=ctx .createRadialGradient(sunX,sunY,5,sunX,sunY,width*.32);glow.addColorStop(0,'#fdf7cdcc');glow.addColorStop(.32,'#f7f4d36a');glow.addColorStop(1,'#f7eeee00');ctx .fillStyle=glow;ctx .fillRect(0,0,width,height);
   ctx .fillStyle='#fff5cf';ctx .globalAlpha=.8;ctx .beginPath();ctx .arc(sunX,sunY,Math.min(width,height)*.052,0,Math.PI*2);ctx .fill();ctx .globalAlpha=1;
   // Distant terraced islands, softly blended into the horizon.
   for(let j=0;j<3;j++){ctx .globalAlpha=.13+j*.055;ctx .fillStyle=['#306d76','#508d88','#b3ccaa'][j];ctx .beginPath();ctx .moveTo(0,height*.4+j*22);for(let x=0;x<=width+45;x+=45)ctx .lineTo(x,height*.37+j*20+Math.sin(x*.012+j*2)*22+Math.sin(x*.037+j)*9);ctx .lineTo(width,height);ctx .lineTo(0,height);ctx .closePath();ctx .fill()}ctx .globalAlpha=1;
   // Floating diorama shadow, grounded by a soft light pool.
   ctx .save();ctx .translate(cx,cy+scale*6.4);ctx .scale(1,.27);const sh=ctx .createRadialGradient(0,0,4,0,0,scale*9.5);sh.addColorStop(0,'#173e48b0');sh.addColorStop(1,'#173e4800');ctx .fillStyle=sh;ctx .beginPath();ctx .arc(0,0,scale*9.5,0,Math.PI*2);ctx .fill();ctx .restore();
   const all        =land.map(l=>({...l,y:l.y,h:l.h}));
   // Trees are cubic sculptures with individual trunks and layered crowns.
   const palette=[['#c1e49b','#72bc80','#459d72'],['#a4d5a5','#5ba77f','#33856a'],['#d5e8a7','#8ac88c','#69a877']];
   for(const t of trees){const growth=reduced?1:smooth((progress-t.delay)/.36),g=Math.max(.12,growth),s=t.size*g,shade=palette[t.shade];
    all.push({x:t.x,z:t.z,y:t.y,h:s*.92,size:.12+s*.09,top:'#ae9874',left:'#98795a',right:'#775e50'});
    const sway=reduced?0:Math.sin(tm*.85+t.x+t.z)*.035*g;
    all.push({x:t.x+sway,z:t.z,y:t.y+s*.55,h:s*.65,size:s*.92,top:shade[0],left:shade[1],right:shade[2]});
    all.push({x:t.x+sway*.7,z:t.z,y:t.y+s*1.12,h:s*.47,size:s*.68,top:shade[0],left:shade[1],right:shade[2]});
    all.push({x:t.x,z:t.z,y:t.y+s*1.55,h:s*.22,size:s*.38,top:'#dceab4',left:shade[0],right:shade[1]});
   }
   for(const b of grass){const k=smooth((progress-b.delay)/.35);if(k>.08)all.push({x:b.x,z:b.z,y:b.y,h:k*.13,size:.14,top:'#d8ebaa',left:'#8dbe82',right:'#589b71'})}
   // A modern circular-reuse pavilion on the plateau, not a copied pixel-art environment.
   for(let j=0;j<3;j++){let x=-3.6+j*1.1,z=-1.85,y=ground(x,z);all.push({x,z,y,h:.32+eased*.25,size:.75,top:'#eef0d3',left:'#b6c4ac',right:'#85aaa3'});all.push({x,z,y:y+.32+eased*.25,h:.07,size:.78,top:'#1c6774',left:'#185565',right:'#417b85'})}
   all.sort((a,b)=>(a.x+a.z)-(b.x+b.z)||a.y-b.y);
   for(const v of all)cube(v);
   // River highlights pulse downstream over the voxel surface.
   for(let j=0;j<13;j++){const z=-6+((j*1.02+(reduced?0:tm*.36))%12.2),x=1.4*Math.sin(z*.64)-.75;const a=project(x-.22,.075,z),b=project(x+.23,.075,z+.28);
    ctx .strokeStyle='#d9fff6a0';ctx .lineWidth=1.35;ctx .beginPath();ctx .moveTo(a[0],a[1]);ctx .lineTo(b[0],b[1]);ctx .stroke()}
   // Wind turbines rise during the scroll; the blades remain gently animated.
   for(const [x,z] of [[4,-3],[4.8,0.3]]){let y=ground(x,z),g=.35+.65*eased;const a=project(x,y,z),b=project(x,y+g*1.9,z);ctx .strokeStyle='#e7f2eb';ctx .lineWidth=Math.max(2,scale*.075);ctx .beginPath();ctx .moveTo(a[0],a[1]);ctx .lineTo(b[0],b[1]);ctx .stroke();for(let k=0;k<3;k++){const angle=k*Math.PI*2/3+(reduced?0:tm*.7);const rr=scale*.52*g;ctx .lineWidth=scale*.055;ctx .strokeStyle='#eff6e8';ctx .beginPath();ctx .moveTo(b[0],b[1]);ctx .lineTo(b[0]+Math.cos(angle)*rr,b[1]+Math.sin(angle)*rr);ctx .stroke()}ctx .fillStyle='#fff';ctx .beginPath();ctx .arc(b[0],b[1],scale*.075,0,Math.PI*2);ctx .fill()}
   // Cloud blocks drifting slowly, suspended above the scene.
   for(const cloud of clouds){const x=cloud.x+(reduced?0:Math.sin(tm*.10+cloud.phase)*.75),z=cloud.z,y=cloud.y;ctx .globalAlpha=.66;for(let j=0;j<3;j++)cube({x:x+j*.61,z:z+(j%2)*.24,y:y+(j===1?.20:0),h:.28,size:cloud.size,top:'#ecf8ee',left:'#c4e3dc',right:'#a4ced0'});ctx .globalAlpha=1}
   section.style.setProperty('--carbon-progress',progress.toFixed(3));section.classList.add('carbon-ready');
  }
  let lastFrame=0;function tick(now       ){if(!visible){raf=0;return}if(!document.hidden&&now-lastFrame>=33){lastFrame=now;draw(now)}if(!reduced)raf=requestAnimationFrame(tick)}
  const ro=new ResizeObserver(resize);ro.observe(art);resize();
  const io=new IntersectionObserver(es=>{visible=!!es[0]?.isIntersecting;if(visible){if(!entered)entered=performance.now();if(!raf){if(reduced)draw(performance.now(),true);else raf=requestAnimationFrame(tick)}}else{cancelAnimationFrame(raf);raf=0}},{rootMargin:'120px'});io.observe(section);
  addEventListener('pagehide',()=>{cancelAnimationFrame(raf);ro.disconnect();io.disconnect()},{once:true})
 });
}

function motion(){
 const gsap=(window       ).gsap,ST=(window       ).ScrollTrigger,Lenis=(window       ).Lenis;
 if(gsap&&ST)gsap.registerPlugin(ST);
 if(reduced)return;
 document.querySelectorAll             ('.section-heading h2,.about-text h2,.reuse-copy h2,.final-cta h2').forEach(el=>{
  if(el.childNodes.length!==1||el.firstChild?.nodeType!==3)return;
  const words=(el.textContent||'').trim().split(/\s+/);el.setAttribute('aria-label',el.textContent||'');el.innerHTML=words.map((w,i)=>'<span aria-hidden="true" class="motion-word" style="--word-delay:'+Math.min(i*47,470)+'ms"><span>'+w.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</span></span>').join(' ');
  const obs=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){el.classList.add('words-in');obs.disconnect()}},{threshold:.17});obs.observe(el);
 });
 if(gsap&&ST){
  const visuals=document.querySelectorAll             ('[data-photo-story]');
  visuals.forEach(v=>{const im=v.querySelector('img');if(im)gsap.fromTo(im,{scale:1.13,yPercent:-4},{scale:1,yPercent:4,ease:'none',scrollTrigger:{trigger:v,start:'top bottom',end:'bottom top',scrub:1.05}})});
  
  

  const wiz=document.querySelector('#wizard-content');if(wiz)new MutationObserver(()=>{gsap.fromTo(wiz,{autoAlpha:.2,y:12},{autoAlpha:1,y:0,duration:.34,ease:'power2.out',overwrite:true})}).observe(wiz,{childList:true});
 }
 document.querySelectorAll             ('.model-card,.feature').forEach(el=>{el.addEventListener('pointermove',ev=>{const r=el.getBoundingClientRect();el.style.setProperty('--tiltx',((ev.clientY-r.top)/r.height-.5)*-8+'deg');el.style.setProperty('--tilty',((ev.clientX-r.left)/r.width-.5)*8+'deg');el.style.setProperty('--spotx',(ev.clientX-r.left)+'px');el.style.setProperty('--spoty',(ev.clientY-r.top)+'px')});el.addEventListener('pointerleave',()=>{el.style.setProperty('--tiltx','0deg');el.style.setProperty('--tilty','0deg')})});
}
function start(){motion();nativePhones();teardown();carbon();sectionMotion()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();

function sectionMotion(){
 if(reduced)return;
 const sections=[...document.querySelectorAll             ('main>section,main>header')];
 sections.forEach((el,i)=>{el.dataset.motion=String(i%5);const io=new IntersectionObserver(es=>{el.classList.toggle('section-in-view',!!es[0]?.isIntersecting)},{threshold:.08});io.observe(el)});
 const els=[...document.querySelectorAll             ('.b2b-benefit,.feature,.model-card,.faq-list details,.legal h2,.legal p')];
 els.forEach((el,i)=>{el.style.setProperty('--card-order',String(i%6));const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){el.classList.add('detail-in');io.disconnect()}},{threshold:.08});io.observe(el)});
 // Scroll-position driven progress on the native scene background, CTA and footer.
 let queued=false;const animate=()=>{queued=false;for(const el of sections){const r=el.getBoundingClientRect();if(r.bottom>=0&&r.top<=innerHeight)el.style.setProperty('--section-scrub',clamp((innerHeight-r.top)/(innerHeight+r.height)).toFixed(3))}};const queue=()=>{if(!queued){queued=true;requestAnimationFrame(animate)}};addEventListener('scroll',queue,{passive:true});queue();
}
