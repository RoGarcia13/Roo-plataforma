/* RUKA avatares v2 (27 dic 2026): estilo juvenil, cabeza grande, volumen suave tipo juguete.
   Se dibujan en canvas 2D con degradados. Misma interfaz que antes: atributos data-* del canvas. */
(()=>{'use strict';
 const palette={
  skin:['#fbe6d6','#e9bb94','#cf9469','#a86c4a','#6f4733'],
  hair:['#2b2420','#5e3d2a','#b88a52','#a8a39c','#7a2f24','#16161c'],
  outfit:['#345b3d','#dfd3b7','#aa684a','#52677a','#c99a3e','#303d36','#f4f1ea','#4a6fa0','#c8b48f','#8a908d','#2f4a6b','#f6f4ee','#b3553b','#e9e2d2','#6b7b70','#6e2a2a','#efe6d2','#d9a441','#f4f1ea']};
 /* Prendas por índice (coincide con la lista de "Ropa"). */
 const garments=[{},{},{},{},{},{},{pants:'#2f3a46',collar:'#e0dccf'},{pants:'#2a2f38',jacket:'#3d5f8f',inner:'#eeeae0'},{pants:'#5b4a3a',sweater:1},{pants:'#3a3f44',hood:1},{pants:'#c9b48d',jacket:'#2b4566',inner:'#f1ece0'},{pants:'#e9e6de',chef:1},{dress:1},{pants:'#3b3438',apron:'#6e2a2a'},
  {pants:'#3a3f3c'},{pants:'#2f3330'},{pants:'#4a3f36',chullo:1},{pants:'#33405a',cap:'#6e2a2a'},{pants:'#3a3f44',vest:'#55645a',collar:'#ffffff'}];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 function shade(hex,f){const v=parseInt(String(hex).slice(1),16);return 'rgb('+[v>>16&255,v>>8&255,v&255].map(c=>Math.round(clamp(c*f+(f>1?(f-1)*40:0),0,255))).join(',')+')'}
 const pick=(a,i)=>palette[a][Number(i)]||palette[a][0];

 const FUR={llama:'#eadcc2',cat:'#d99a5b',dog:'#a8794f',bear:'#6e4b36',horse:'#8a5a3b',owl:'#9a7552',eagle:'#5b3f2a',butterfly:'#e9bb94',capybara:'#a47a52'};
 function draw(canvas,ts){
  const ctx=canvas.getContext('2d');if(!ctx)return;
  const dpr=Math.min(2.5,window.devicePixelRatio||1);
  if(canvas.clientWidth&&canvas.dataset.hd!==String(canvas.clientWidth)){canvas.width=Math.round(canvas.clientWidth*dpr);canvas.height=Math.round(canvas.clientHeight*dpr);canvas.dataset.hd=String(canvas.clientWidth)}
  const W=canvas.width,Hh=canvas.height,d=canvas.dataset,pose=d.pose||'idle',sp=FUR[d.species]?d.species:'human';
  const skin=(sp==='human'||sp==='butterfly')?pick('skin',d.skin||2):(d.skin!=null&&d.skin!==''&&d.furtone==='1'?pick('skin',d.skin):FUR[sp]),hair=pick('hair',d.hair||0),shirt=pick('outfit',d.outfit||0),gar=garments[Number(d.outfit)||0]||{},style=d.hairstyle||'short';
  const big=canvas.classList.contains('v6-avatar-preview'),t=reduced.matches?0:ts/1000;
  ctx.clearRect(0,0,W,Hh);
  const u=Math.min(W/2.1,Hh/4.45),cx=W/2,base=Hh*.97;
  const sit=pose==='sitting'||pose==='eating',walk=pose==='walking',work=pose==='working',wave=pose==='waving',eat=pose==='eating';
  const yaw=Number(d.yaw??-8)*Math.PI/180+Math.sin(t*1.1)*.06;
  const sy=Math.sin(yaw),cy=Math.cos(yaw),back=cy<-.05,wide=.66+.34*Math.abs(cy);
  const step=Math.sin(t*(walk?7:3)),bob=walk?Math.abs(step)*.05:Math.sin(t*2)*.015;
  const X=x=>cx+x*u,Y=y=>base-(y+bob)*u,lw=Math.max(1,u*.026);
  const pants=gar.dress?skin:(gar.pants||'#434c47'),top=gar.jacket||shirt;
  function blob(x,y,rx,ry,col,rot=0,noLine){ctx.save();ctx.translate(X(x),Y(y));ctx.rotate(-rot);const R=Math.max(rx,ry)*u;const g=ctx.createRadialGradient(-rx*u*.35,-ry*u*.45,R*.05,0,0,R*1.25);g.addColorStop(0,shade(col,1.14));g.addColorStop(.55,col);g.addColorStop(1,shade(col,.76));ctx.beginPath();ctx.ellipse(0,0,rx*u,ry*u,0,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();if(!noLine){ctx.lineWidth=lw;ctx.strokeStyle=shade(col,.6);ctx.stroke()}ctx.restore()}
  function limb(x1,y1,x2,y2,r,col){ctx.lineCap='round';ctx.beginPath();ctx.moveTo(X(x1),Y(y1));ctx.lineTo(X(x2),Y(y2));ctx.lineWidth=r*2*u+lw*2;ctx.strokeStyle=shade(col,.6);ctx.stroke();ctx.lineWidth=r*2*u;ctx.strokeStyle=col;ctx.stroke();ctx.beginPath();ctx.moveTo(X(x1-r*.35),Y(y1));ctx.lineTo(X(x2-r*.35),Y(y2));ctx.lineWidth=r*.55*u;ctx.strokeStyle=shade(col,1.12);ctx.globalAlpha=.5;ctx.stroke();ctx.globalAlpha=1}
  function torso(col,sw,yt,yb){const w1=sw*wide,w2=(sw-.08)*wide,w3=(sw-.05)*wide;ctx.beginPath();ctx.moveTo(X(-w1+.1),Y(yt));ctx.quadraticCurveTo(X(-w1),Y(yt),X(-w1),Y(yt-.16));ctx.quadraticCurveTo(X(-w2),Y((yt+yb)/2),X(-w3),Y(yb));ctx.quadraticCurveTo(X(0),Y(yb-.06),X(w3),Y(yb));ctx.quadraticCurveTo(X(w2),Y((yt+yb)/2),X(w1),Y(yt-.16));ctx.quadraticCurveTo(X(w1),Y(yt),X(w1-.1),Y(yt));ctx.quadraticCurveTo(X(0),Y(yt+.05),X(-w1+.1),Y(yt));ctx.closePath();const g=ctx.createLinearGradient(X(-w1),0,X(w1),0);g.addColorStop(0,shade(col,1.12));g.addColorStop(.45,col);g.addColorStop(1,shade(col,.74));ctx.fillStyle=g;ctx.fill();ctx.lineWidth=lw;ctx.strokeStyle=shade(col,.6);ctx.stroke()}
  function tri(pts,col){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(X(x),Y(y)):ctx.moveTo(X(x),Y(y)));ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.lineWidth=lw;ctx.strokeStyle=shade(col,.6);ctx.stroke()}
  ctx.fillStyle='rgba(30,40,34,.14)';ctx.beginPath();ctx.ellipse(cx,base+1,u*.62,u*.12,0,0,Math.PI*2);ctx.fill();
  const kid=d.age==='kid';const hipY=kid?(sit?.55:.82):(sit?.72:1.22),bodyY=hipY+(kid?.5:.64),neckL=sp==='llama'||sp==='horse'?.42:kid?.12:.18,headY=bodyY+(kid?.8:.98)+neckL,HR=kid?.43:.44,TW=kid?.4:.47,SH=kid?.38:.5,AL=kid?.38:.5;const human=sp==='human'||sp==='butterfly';
  // piernas y zapatos
  const shoe=sp==='human'?'#34302d':shade(skin,.7);
  if(sit){for(const k of [-1,1]){limb(k*.17*wide,hipY,k*.2*wide,hipY-.05,.14,pants);limb(k*.2*wide,hipY-.05,k*.22*wide,.12,.12,pants);blob(k*.23*wide,.07,.16,.08,shoe)}}
  else{for(const k of [-1,1]){const sw=walk?k*step*.14:0;limb(k*.17*wide,hipY,k*.18*wide+sw,.16,.135,pants);blob(k*.19*wide+sw-.04*sy,.07,.17,.08,shoe)}}
  if(gar.dress){ctx.beginPath();ctx.moveTo(X(-.38*wide),Y(bodyY+.1));ctx.lineTo(X(.38*wide),Y(bodyY+.1));ctx.lineTo(X(.56*wide),Y(hipY-.42));ctx.quadraticCurveTo(X(0),Y(hipY-.54),X(-.56*wide),Y(hipY-.42));ctx.closePath();ctx.fillStyle=shirt;ctx.fill();ctx.lineWidth=lw;ctx.strokeStyle=shade(shirt,.6);ctx.stroke()}
  const arms=[-1,1].map(k=>{let a1,a2;
   if(wave&&k===1){a1=2.4;a2=2.95+Math.sin(t*6)*.35}
   else if(eat&&k===1){const m=(Math.sin(t*2.2)+1)/2;a1=.45+m*.4;a2=2.55+m*.3}
   else if(work){a1=.3;a2=1.45+Math.sin(t*5+k)*.25}
   else if(walk){a1=.1+k*step*.32;a2=a1+.12}
   else{a1=.1+Math.sin(t*1.6+k)*.03;a2=.16}
   return {k,a1,a2,z:k*sy}});
  const longSleeve=gar.jacket||gar.sweater||gar.hood||gar.chef||gar.collar;
  function drawArm(A){const k=A.k,sx=k*(TW-.04)*wide,syy=bodyY+SH;const ex=sx+k*Math.sin(A.a1)*AL,ey=syy-Math.cos(A.a1)*AL;const hx=ex+k*Math.sin(A.a2)*AL*.88,hy=ey-Math.cos(A.a2)*AL*.88;limb(sx,syy,ex,ey,.115,top);limb(ex,ey,hx,hy,.095,longSleeve?top:skin);blob(hx,hy,.1,.11,skin)}
  if(sp==='human'&&style==='long'&&!gar.chef&&!gar.chullo)blob(0,headY-.3,HR*1.05,.58,hair);
  arms.filter(a=>a.z>0).forEach(drawArm);
  if(gar.hood)blob(0,bodyY+.72,.42,.2,shirt);
  // torso
  if(sp==='butterfly'){const fl=Math.sin(t*3)*.08;for(const k of [-1,1]){blob(k*(.55+fl),bodyY+.55,.42,.5,'#e58a3a',k*.35);blob(k*(.48+fl),bodyY+.05,.3,.32,'#6e2a2a',k*-.3);blob(k*(.58+fl),bodyY+.62,.14,.16,'#f4f1e7',0,true)}}
  torso(pants,TW-.07,hipY+.25,hipY-.12);
  torso(top,TW,bodyY+(kid?.5:.64),hipY+.04);
  const fx=-sy*.2;
  if(!back){
   if(gar.jacket)blob(fx,bodyY+.05,.12*cy+.02,.6,gar.inner,0,true);
   if(gar.vest){blob(fx-.24*cy,bodyY-.02,.17*cy+.03,.6,gar.vest);blob(fx+.24*cy,bodyY-.02,.17*cy+.03,.6,gar.vest)}
   if(gar.collar)for(const k of [-1,1])blob(fx+k*.1*cy,bodyY+.62,.11*cy+.02,.06,gar.collar,k*.4);
   if(gar.apron){ctx.beginPath();const ax=X(fx),ay=Y(bodyY+.3),aw=.3*u*Math.max(.3,cy),ah=1.05*u;ctx.roundRect?ctx.roundRect(ax-aw,ay,aw*2,ah,u*.08):ctx.rect(ax-aw,ay,aw*2,ah);ctx.fillStyle=gar.apron;ctx.fill();ctx.lineWidth=lw;ctx.strokeStyle=shade(gar.apron,.6);ctx.stroke();ctx.fillStyle=shade(gar.apron,1.3);ctx.fillRect(ax-aw*.5,ay+ah*.35,aw,u*.05);limb(fx-.2*cy,bodyY+.3,fx-.12*cy,bodyY+.66,.025,gar.apron);limb(fx+.2*cy,bodyY+.3,fx+.12*cy,bodyY+.66,.025,gar.apron)}
   if(gar.chef)for(const k of [-1,1])for(const y of [.3,.05,-.2])blob(fx+k*.11*cy,bodyY+y,.035,.035,'#c9c3b4',0,true);
   if(gar.sweater){ctx.strokeStyle=shade(shirt,.84);ctx.lineWidth=lw;for(const y of [-.4,-.18,.04,.26]){ctx.beginPath();ctx.ellipse(X(0),Y(bodyY+y),.42*wide*u,.05*u,0,0,Math.PI);ctx.stroke()}}
   if(gar.hood){limb(fx-.08,bodyY+.55,fx-.09,bodyY+.2,.018,'#ece6d8');limb(fx+.08,bodyY+.55,fx+.09,bodyY+.2,.018,'#ece6d8')}
  }
  // cuello
  if(sp==='llama'||sp==='horse')limb(0,bodyY+.6,-sy*.05,headY-.2,.17,skin);else blob(0,bodyY+(kid?.58:.74),.12,.14,skin);
  const P=(th,r=HR)=>({x:Math.sin(th+yaw)*r*.9,v:Math.cos(th+yaw)});
  // orejas
  if(human){for(const k of [-1,1]){const e=P(k*1.57);if(e.v>-.4)blob(e.x*1.08,headY-.02,.08,.11,skin)}}
  else if(sp==='horse'){for(const k of [-1,1]){const e=P(k*.7);tri([[e.x-.07,headY+.4],[e.x+.07,headY+.4],[e.x+k*.03,headY+.62]],skin)}}
  else if(sp==='owl'){for(const k of [-1,1]){const e=P(k*.75);tri([[e.x-.1,headY+.3],[e.x+.08,headY+.3],[e.x+k*.12,headY+.58]],shade(skin,.8))}}
  else if(sp==='capybara'){for(const k of [-1,1]){const e=P(k*.95);blob(e.x,headY+.33,.08,.07,shade(skin,.8))}}
  else if(sp==='llama'){for(const k of [-1,1]){const e=P(k*1.1);blob(e.x*.8,headY+.5,.08,.22,skin,k*.25);blob(e.x*.8,headY+.5,.04,.14,'#c99e8c',k*.25,true)}}
  else if(sp==='cat'){for(const k of [-1,1]){const e=P(k*.9);tri([[e.x-.13,headY+.28],[e.x+.13,headY+.28],[e.x+k*.06,headY+.66]],skin);tri([[e.x-.06,headY+.32],[e.x+.06,headY+.32],[e.x+k*.04,headY+.54]],'#f0b8b0')}}
  else if(sp==='bear'){for(const k of [-1,1]){const e=P(k*.95);blob(e.x,headY+.36,.15,.14,skin);blob(e.x,headY+.36,.08,.07,shade(skin,1.25),0,true)}}
  // cabeza
  if(sp==='llama')blob(0,headY+.02,HR*.78,HR*1.05,skin);
  else if(sp==='horse'){blob(0,headY+.04,HR*.72,HR*1.12,skin);for(let i=0;i<5;i++)blob(-sy*.05+.02*i,headY+.42-i*.16,.1,.12,'#2a1d16',0,true)}
  else if(sp==='owl')blob(0,headY,HR*1.1,HR*.98,skin);
  else if(sp==='eagle')blob(0,headY,HR*.98,HR*1.02,'#f3efe6');
  else if(sp==='capybara')blob(0,headY-.02,HR*1.08,HR*.86,skin);
  else if(sp==='cat'||sp==='bear')blob(0,headY,HR*1.04,HR*.96,skin);
  else blob(0,headY,HR,HR*1.13,skin);
  if(sp==='dog'){for(const k of [-1,1]){const e=P(k*1.4);if(e.v>-.5)blob(e.x*1.4,headY-.03,.1,.23,shade(skin,.72),k*.18)}}
  if(sp==='llama'){blob(-sy*.05,headY+.42,.24,.12,shade(skin,1.08))}
  // cara
  if(!back){
   const blink=(t%4.6>4.42)?.15:1,eyeY=headY+(human?.02:sp==='capybara'?.1:.06);
   if(sp==='owl')for(const k of [-1,1]){const e=P(k*.42);if(e.v>.1){ctx.fillStyle='#f4e7c8';ctx.beginPath();ctx.ellipse(X(e.x),Y(eyeY),.17*u*Math.max(.4,e.v),.17*u,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#f0b33c';ctx.beginPath();ctx.ellipse(X(e.x),Y(eyeY),.11*u*Math.max(.4,e.v),.11*u,0,0,Math.PI*2);ctx.fill()}}
   for(const k of [-1,1]){const e=P(k*.4);if(e.v>.15){const ex=X(e.x),ey=Y(eyeY),sq=Math.max(.35,e.v);
     if(human){ctx.fillStyle='#fbf8f2';ctx.beginPath();ctx.ellipse(ex,ey,.085*u*sq,.05*u*blink,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle=shade(skin,.55);ctx.lineWidth=lw*.8;ctx.stroke()}
     const ir=(human?.042:sp==='capybara'?.035:.06)*u;ctx.fillStyle=sp==='cat'?'#4f7a3a':'#3b2a20';ctx.beginPath();ctx.ellipse(ex+(-sy*.02*u),ey,ir*sq,ir*blink*(human?1.05:1.2),0,0,Math.PI*2);ctx.fill();
     ctx.fillStyle='#161210';ctx.beginPath();ctx.ellipse(ex+(-sy*.02*u),ey,ir*.5*sq,(sp==='cat'?ir*.95:ir*.5)*blink,0,0,Math.PI*2);ctx.fill();
     if(blink>.5){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex-ir*.35,ey-ir*.4,ir*.32,0,Math.PI*2);ctx.fill()}
     if(human||sp==='eagle'){ctx.strokeStyle=sp==='eagle'?'#3a2a20':shade(hair,.95);ctx.lineWidth=lw*1.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(ex-.1*u*sq,ey-.11*u);ctx.quadraticCurveTo(ex,ey-.15*u,ex+.1*u*sq,ey-.11*u);ctx.stroke()}}}
   const m=P(0);
   if(human){if(m.v>.2){const mx=X(m.x),ny=Y(headY-.14);ctx.strokeStyle=shade(skin,.68);ctx.lineWidth=lw*1.1;ctx.beginPath();ctx.moveTo(mx-sy*.03*u,ny-.06*u);ctx.quadraticCurveTo(mx+(-sy*.06+.03)*u,ny,mx,ny+.012*u);ctx.stroke();
     const my=Y(headY-.3);if(eat&&Math.sin(t*2.2)>.4){ctx.fillStyle='#8a3d36';ctx.beginPath();ctx.ellipse(mx,my,.05*u,.04*u,0,0,Math.PI*2);ctx.fill()}else{ctx.strokeStyle='#a8574c';ctx.lineWidth=lw*1.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(mx-.09*u*m.v,my-.01*u);ctx.quadraticCurveTo(mx,my+.05*u,mx+.09*u*m.v,my-.01*u);ctx.stroke()}
     for(const k of [-1,1]){const b=P(k*.7);if(b.v>.2){ctx.fillStyle='rgba(222,120,110,.18)';ctx.beginPath();ctx.ellipse(X(b.x),Y(headY-.17),.08*u*b.v,.045*u,0,0,Math.PI*2);ctx.fill()}}}}
   else if(sp==='owl'||sp==='eagle'){if(m.v>.1){const bx=m.x*1.05,by=headY-(sp==='eagle'?.12:.1);tri([[bx-.08,by+.06],[bx+.08,by+.06],[bx+(sp==='eagle'?.05:0),by-(sp==='eagle'?.2:.14)]],sp==='eagle'?'#f2b632':'#d98a2b')}}
   else{const mz=sp==='llama'||sp==='horse'?.3:sp==='capybara'?.32:.24;const mzx=m.x*1.05,mzy=headY-(sp==='llama'?.26:sp==='horse'?.34:.18);blob(mzx,mzy,mz*Math.max(.55,cy),mz*.68,sp==='bear'?shade(skin,1.35):sp==='dog'||sp==='horse'?shade(skin,1.2):sp==='capybara'?shade(skin,.85):'#f7efe4');
     const nx=X(mzx),ny=Y(mzy+.08);if(sp==='horse'||sp==='capybara'){ctx.fillStyle='#3a2a22';for(const k of [-1,1]){ctx.beginPath();ctx.ellipse(nx+k*.07*u,ny+.02*u,.03*u,.022*u,0,0,Math.PI*2);ctx.fill()}}else{ctx.fillStyle=sp==='cat'?'#e58e94':'#2a211d';ctx.beginPath();ctx.ellipse(nx,ny,(sp==='cat'?.045:.07)*u,(sp==='cat'?.032:.05)*u,0,0,Math.PI*2);ctx.fill()}
     ctx.strokeStyle='#3a2a24';ctx.lineWidth=lw*1.1;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(nx,ny+.03*u);ctx.lineTo(nx,ny+.08*u);ctx.moveTo(nx-.07*u,ny+.12*u);ctx.quadraticCurveTo(nx,ny+.07*u,nx+.07*u,ny+.12*u);ctx.stroke();
     if(sp==='cat'){ctx.strokeStyle='rgba(60,40,30,.6)';ctx.lineWidth=lw*.7;for(const k of [-1,1])for(const dy of [-.03,.02]){ctx.beginPath();ctx.moveTo(nx+k*.1*u,ny+(dy+.06)*u);ctx.lineTo(nx+k*.32*u,ny+(dy*2+.04)*u);ctx.stroke()}}}
  }
  // pelo y gorros
  const hx=-sy*.04;const HY=headY+(human?.06:sp==='llama'||sp==='horse'?.38:.2);
  if(gar.chef){blob(0,HY+.46,HR*.84,.11,'#f6f4ee');blob(0,HY+.64,HR*.92,.2,'#fbfaf6')}
  else if(gar.chullo){blob(0,HY+.3,HR*1.06,.3,'#b3343a');ctx.save();ctx.beginPath();ctx.ellipse(X(0),Y(HY+.3),HR*1.06*u,.3*u,0,Math.PI,2*Math.PI);ctx.clip();ctx.fillStyle='#f1c24b';for(let i=-6;i<=6;i++){const zx=X(i*.1+(yaw%1)*.1);ctx.beginPath();ctx.moveTo(zx,Y(HY+.32));ctx.lineTo(zx+.05*u,Y(HY+.39));ctx.lineTo(zx+.1*u,Y(HY+.32));ctx.lineTo(zx+.05*u,Y(HY+.25));ctx.closePath();ctx.fill()}ctx.fillStyle='#2e6b54';ctx.fillRect(X(-1),Y(HY+.47),2*u,.04*u);ctx.restore();for(const k of [-1,1]){const e=P(k*1.45);if(e.v>-.3){blob(e.x*1.05,HY-.08,.09,.2,'#b3343a');limb(e.x*1.05,HY-.27,e.x*1.05,HY-.46,.015,'#f1c24b')}}blob(hx,HY+.6,.08,.08,'#f1c24b')}
  else if(!human){if(sp==='llama')for(let i=-2;i<=2;i++)blob(i*.08-sy*.05,headY+.5+.02*(2-Math.abs(i)),.09,.08,shade(skin,1.1))}
  else if(sp==='butterfly'||human){
   if(sp==='butterfly'){for(const k of [-1,1]){const e=P(k*.35);limb(e.x,headY+.4,e.x+k*.14,headY+.78,.018,'#3a2a24');blob(e.x+k*.15,headY+.8,.05,.05,'#e58a3a')}}
   if(style==='curly'){for(let i=0;i<14;i++){const a=Math.PI*(i/13);blob(Math.cos(a)*HR*1.12,headY+.06+Math.sin(a)*HR*1.1,.14,.13,hair,0,true)}}
   if(back){blob(0,headY+.02,HR*1.05,HR*1.12,hair)}
   const fx=-sy*.18;const g=ctx.createLinearGradient(0,Y(headY+HR*1.2),0,Y(headY));g.addColorStop(0,shade(hair,1.18));g.addColorStop(1,shade(hair,.86));
   ctx.beginPath();ctx.moveTo(X(-HR*1.04),Y(headY-.04));ctx.bezierCurveTo(X(-HR*1.16),Y(headY+HR*1.52),X(HR*1.16),Y(headY+HR*1.52),X(HR*1.04),Y(headY-.04));
   if(!back){ctx.quadraticCurveTo(X(HR*.86),Y(headY+.16),X(HR*.5+fx),Y(headY+.2));ctx.quadraticCurveTo(X(fx),Y(headY+.12),X(-HR*.4+fx),Y(headY+.24));ctx.quadraticCurveTo(X(-HR*.9),Y(headY+.2),X(-HR*1.04),Y(headY-.04))}
   ctx.closePath();ctx.fillStyle=g;if(style==='shaved'){ctx.globalAlpha=.45}ctx.fill();ctx.globalAlpha=1;if(style!=='shaved'){ctx.lineWidth=lw;ctx.strokeStyle=shade(hair,.6);ctx.stroke()}
   if(style==='wavy'){for(let i=-2;i<=2;i++)blob(i*.17,headY+HR*1.02-.03*Math.abs(i),.13,.08,hair,i*.25,true);for(const k of [-1,1]){const e=P(k*1.35);if(e.v>-.3)blob(e.x*1.08,headY-.08,.09,.2,hair,0,true)}}
   if(style==='long'){for(const k of [-1,1]){const e=P(k*1.3);if(e.v>-.35)blob(e.x*1.1,headY-.24,.11,.42,hair,k*.05)}}
   if(style==='bun')blob(-sy*.04,headY+HR*1.16,.16,.14,hair);
   if(style==='short'){for(const k of [-1,1]){const e=P(k*1.32);if(e.v>-.2)blob(e.x*1.06,headY-.02,.05,.1,hair,0,true)}for(let i=-2;i<=2;i++)blob(i*.12-sy*.05,headY+HR*1.08-.02*Math.abs(i),.11,.07,hair,i*.3,true)}
   if(style==='joven'){for(let i=-3;i<=3;i++)blob(i*.1-sy*.06,headY+HR*1.12-.025*Math.abs(i)+(i%2?.03:0),.1,.09,hair,i*.35,true);blob(HR*.45,headY+HR*.86,.16,.07,hair,-.5,true);for(const k of [-1,1]){const e=P(k*1.32);if(e.v>-.2)blob(e.x*1.06,headY-.02,.045,.08,hair,0,true)}}
   if(style==='rulos'){for(let i=0;i<9;i++){const a=Math.PI*(.12+.76*i/8);blob(Math.cos(a)*HR*.95,headY+.1+Math.sin(a)*HR*1.08,.1,.1,hair,0,true)}}
  }
  if(gar.cap){blob(0,HY+.36,HR*1.02,.22,gar.cap);if(!back){const v=P(0);blob(v.x*1.2,HY+.2,.34*Math.max(.35,cy),.07,shade(gar.cap,.85))}blob(hx,HY+.58,.04,.035,shade(gar.cap,1.25))}
  arms.filter(a=>a.z<=0).forEach(drawArm);
 }
 let last=0;function frame(ts){if(ts-last>=60){last=ts;for(const c of document.querySelectorAll('canvas[data-ruka-avatar]')){if(c.offsetWidth&&c.offsetHeight){const r=c.getBoundingClientRect();if(r.bottom>=-50&&r.top<=innerHeight+50)draw(c,ts)}}}requestAnimationFrame(frame)}requestAnimationFrame(frame);
 window.RukaAvatar={palette,draw,getLook:()=>'soft'};
})();
