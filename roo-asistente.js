/* Roo, asistente de la demo (respuestas guiadas, sin IA real).
   Cliente: ayuda a encontrar la carta, reservar y escribir por WhatsApp.
   Equipo: pasos a seguir la primera vez que entra cada perfil. */
(()=>{'use strict';
 const $=s=>document.querySelector(s);
 const en=()=>($('#lang')||{}).value==='en';
 const staffMode=()=>/^#equipo/.test(location.hash);
 const me=()=>{try{const A=window.RukaApp;return A&&A.S.staff?A.STAFF.find(x=>x.id===A.S.staff)||null:null}catch{return null}};
 const goSec=id=>{const pg=id==='carta'?'carta':'visita';if(location.hash!=='#'+pg)location.hash=pg;else window.scrollTo({top:0,behavior:'smooth'})};
 const C={
  es:{hi:'Hola, soy Roo. ¿En qué te ayudo?',sub:'Respuestas rápidas',close:'Cerrar',
   q:[['carta','Ver la carta'],['reco','¿Qué me recomiendas?'],['reserva','Reservar una mesa'],['visita','Horario y dirección'],['wa','Escribir por WhatsApp']],
   a:{carta:'Te llevo a la carta. Toca + para agregar y luego "Ver pedido".',reco:'Si es tu primera vez: un latte con un brownie, o un chocolate de cacao peruano. Para almorzar, el wrap de pollo.',reserva:'Te llevo al salón. Elige una mesa libre (en verde) y toca "Reservar". No necesitas cuenta.',visita:'Te llevo a "Visítanos". El horario y la dirección reales están por confirmar en esta demo.',wa:'Toca el botón verde de abajo y se abre WhatsApp para escribirnos.'},
   gH:'Primeros pasos',gSub:'Guía para tu primer día',got:'Entendido',again:'Ver los pasos otra vez',
   none:['Toca tu perfil (Mozo, Cocina, Barra, Caja...).','Escribe tu código y entra.','Te mostraré los pasos de tu puesto.'],
   steps:{mozo:['Abre "Mesas" y toca la mesa del cliente.','Toca "Tomar pedido" y agrega productos con +.','Toca "Enviar a cocina y barra".','Cuando diga "Listo", lleva primero la bebida y luego el plato.','Para cobrar, avisa a Caja.'],
    cocina:['Abre "Cocina y barra".','Cada pedido muestra los minutos: verde, ámbar y rojo si se demora.','Toca "Listo" cuando el plato esté. Si te equivocas, "Deshacer".'],
    barra:['Abre "Cocina y barra".','La bebida va primero: atiéndela apenas llegue.','Toca "Listo". Si se te pasa, la fila se pone ámbar y luego roja.'],
    caja:['Abre "Caja y cobro" y elige la mesa.','Elige el medio de pago y el comprobante (boleta o factura).','Si pasa de S/ 700, pide el DNI. Luego "Cobrar".','Al final del día, haz el cierre de caja.'],
    admin:['Revisa "Insumos": los que están en rojo se acaban.','Mira las reservas del día.','En "Reportes" ves las ventas por hora y producto.'],
    gerencia:['Mira "Mesas" y "Cocina y barra" para ver cómo va el servicio.','En "Carta y costos" cambias precios y marcas "Agotado".','En "Horarios y asistencia" armas los turnos.','En "Reportes" ves ventas y margen.']}},
  en:{hi:"Hi, I'm Roo. How can I help?",sub:'Quick answers',close:'Close',
   q:[['carta','See the menu'],['reco','What do you recommend?'],['reserva','Book a table'],['visita','Hours and address'],['wa','Message on WhatsApp']],
   a:{carta:'Taking you to the menu. Tap + to add, then "View order".',reco:'First time? A latte with a brownie, or a Peruvian cacao hot chocolate. For lunch, the chicken wrap.',reserva:'Taking you to the room. Pick a free table (green) and tap "Book". No account needed.',visita:'Taking you to "Visit us". Real hours and address are still to be confirmed in this demo.',wa:'Tap the green button below and WhatsApp opens so you can message us.'},
   gH:'First steps',gSub:'Guide for your first day',got:'Got it',again:'Show the steps again',
   none:['Tap your profile (Server, Kitchen, Bar, Cashier...).','Type your code and sign in.',"I'll show you the steps for your role."],
   steps:{mozo:['Open "Tables" and tap the guest\'s table.','Tap "Take order" and add items with +.','Tap "Send to kitchen and bar".','When it says "Ready", bring the drink first, then the dish.','To charge, tell the cashier.'],
    cocina:['Open "Kitchen & bar".','Each order shows minutes: green, amber, then red if late.','Tap "Ready" when the dish is done. Made a mistake? "Undo".'],
    barra:['Open "Kitchen & bar".','Drinks go first: make them as soon as they arrive.','Tap "Ready". If it runs late, the row turns amber, then red.'],
    caja:['Open "Cash & payment" and pick the table.','Pick the payment method and the receipt.','Over S/ 700, ask for the DNI. Then "Charge".','At the end of the day, close the till.'],
    admin:['Check "Supplies": red ones are running out.','Look at today\'s bookings.','"Reports" shows sales by hour and product.'],
    gerencia:['Check "Tables" and "Kitchen & bar" to follow the service.','"Menu & costs" changes prices and marks "Sold out".','"Schedules & attendance" builds the shifts.','"Reports" shows sales and margin.']}}};
 const L=()=>C[en()?'en':'es'];
 const box=document.createElement('div');box.id='roo';box.innerHTML=`<button type="button" id="rooFab" aria-expanded="false" aria-controls="rooPanel"><canvas width="46" height="46" data-ruka-avatar data-pose="waving" data-skin="1" data-hair="1" data-hairstyle="long" data-outfit="15" data-yaw="-10" aria-hidden="true"></canvas><b>Roo</b></button><button type="button" id="rooMin" aria-label="Achicar a Roo">–</button><section id="rooPanel" hidden aria-live="polite"><header><canvas width="56" height="70" data-ruka-avatar data-pose="waving" data-skin="1" data-hair="1" data-hairstyle="long" data-outfit="15" data-yaw="-10" aria-hidden="true"></canvas><div><b id="rooH"></b><small id="rooS"></small></div><button type="button" id="rooX" aria-label="Cerrar">×</button></header><div id="rooBody"></div></section>`;
 document.body.appendChild(box);
 const clampRoo=()=>{const b=parseFloat(box.style.bottom);if(b&&(b>innerHeight-150||b<8)){box.style.bottom=Math.max(12,Math.min(innerHeight-150,84))+'px'}};addEventListener('resize',clampRoo);setTimeout(clampRoo,50);
 /* Roo se puede mover hacia arriba o abajo, achicar y cerrar siempre */
 const side=v=>{box.classList.toggle('left',v==='l');box.style.left='';box.style.right=''};
 try{const y=+localStorage.getItem('roo-bottom');if(y)box.style.bottom=y+'px';side(localStorage.getItem('roo-side')||'r');if(localStorage.getItem('roo-min')==='1')box.classList.add('min')}catch{}
 const fab=$('#rooFab'),panel=$('#rooPanel'),body=$('#rooBody');
 const open=v=>{panel.hidden=!v;fab.setAttribute('aria-expanded',String(v));box.classList.toggle('on',v)};
 function renderClient(msg){const l=L();$('#rooH').textContent=l.hi;$('#rooS').textContent=l.sub;body.innerHTML=(msg?`<p class="roo-msg">${msg}</p>`:'')+`<div class="roo-q">${l.q.map(([k,v])=>`<button type="button" data-roo="${k}">${v}</button>`).join('')}</div>`}
 function renderGuide(){const l=L(),u=me(),st=u?(l.steps[u.role]||l.steps.mozo):l.none;$('#rooH').textContent=l.gH;$('#rooS').textContent=l.gSub;body.innerHTML=`<ol class="roo-steps">${st.map(s=>`<li>${s}</li>`).join('')}</ol><button type="button" class="btn main small" id="rooGot">${l.got}</button>`}
 const render=()=>{$('#rooX').setAttribute('aria-label',L().close);staffMode()?renderGuide():renderClient()};
 let drag=null,dragged=false;
 fab.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,b:parseFloat(getComputedStyle(box).bottom)||84};dragged=false;try{fab.setPointerCapture(e.pointerId)}catch{}});
 addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=drag.y-e.clientY;if(Math.hypot(dx,dy)>8&&!dragged){dragged=true;box.classList.add('dragging')}if(dragged){const nb=Math.max(12,Math.min(innerHeight-140,drag.b+dy));box.style.bottom=nb+'px';box.style.right='auto';box.style.left=Math.max(4,Math.min(innerWidth-56,e.clientX-26))+'px';e.preventDefault()}},{passive:false});
 const drop=e=>{if(drag&&dragged){const sd=(e&&e.clientX!=null?e.clientX:innerWidth)<innerWidth/2?'l':'r';box.classList.remove('dragging');side(sd);try{localStorage.setItem('roo-bottom',parseInt(box.style.bottom));localStorage.setItem('roo-side',sd)}catch{}}drag=null};
 addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
 fab.addEventListener('click',e=>{if(dragged){dragged=false;e.preventDefault();return}if(box.classList.contains('min')){box.classList.remove('min');try{localStorage.setItem('roo-min','0')}catch{}return}const v=panel.hidden;render();open(v)});
 $('#rooMin').addEventListener('click',e=>{e.stopPropagation();open(false);box.classList.add('min');try{localStorage.setItem('roo-min','1')}catch{}});
 document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!box.contains(e.target))open(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)open(false)});
 $('#rooX').addEventListener('click',()=>open(false));
 body.addEventListener('click',e=>{const b=e.target.closest('[data-roo]');if(b){const k=b.dataset.roo,l=L();renderClient(l.a[k]);if(k==='carta')goSec('carta');if(k==='reserva')goSec('espacio');if(k==='visita')goSec('visita');if(k==='wa'){const w=$('#waFab');if(w){w.classList.add('nudge');setTimeout(()=>w.classList.remove('nudge'),1600)}}return}
  if(e.target.id==='rooGot'){open(false);const u=me();try{localStorage.setItem('roo-guia-'+(u?u.role:'login'),'1')}catch{}}});
 /* Primera vez de cada perfil: abre la guía sola, una vez. */
 let lastRole=null;
 function check(){const hidden=location.hash==='#ingresar'||location.hash==='';box.hidden=hidden;if(hidden){open(false);return}
  box.classList.toggle('staff',staffMode());
  if(staffMode()){const u=me(),k='roo-guia-'+(u?u.role:'login');if(u&&u.role!==lastRole){lastRole=u.role;let seen=false;try{seen=!!localStorage.getItem(k)}catch{}if(!seen){renderGuide();open(true)}}}
  else if(!panel.hidden&&$('#rooGot'))open(false)}
 addEventListener('hashchange',()=>setTimeout(check,60));document.addEventListener('click',()=>setTimeout(check,120));
 $('#lang')&&$('#lang').addEventListener('change',()=>{if(!panel.hidden)render();$('#rooMin').setAttribute('aria-label',en()?'Make Roo small':'Achicar a Roo')});
 setTimeout(check,400);
})();
