(function(){
  'use strict';
  const D=window.BANK_DATA;
  const page=document.body.dataset.page||'dashboard';
  const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
  const fmt={
    eur:v=>new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR',minimumFractionDigits:2}).format(v),
    num:(v,d=2)=>new Intl.NumberFormat('es-ES',{minimumFractionDigits:d,maximumFractionDigits:d}).format(v),
    pct:(v,d=2)=>`${v>0?'+':''}${new Intl.NumberFormat('es-ES',{minimumFractionDigits:d,maximumFractionDigits:d}).format(v)} %`,
    short:v=>Math.abs(v)>=1e6?`${(v/1e6).toFixed(2)} M€`:Math.abs(v)>=1e3?`${(v/1e3).toFixed(1)} K€`:fmt.eur(v)
  };
  const icons={
    menu:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    home:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 12l9-8 9 8v8H3z"/><path d="M9 21v-6h6v6"/></svg>',
    account:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14"/><path d="M3 10h18"/></svg>',
    chart:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 19V9m5 10V5m5 14v-7m5 7V3"/></svg>',
    globe:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18"/></svg>',
    transfer:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 7h15M15 3l4 4-4 4M20 17H5m4-4l-4 4 4 4"/></svg>',
    order:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 19V9m6 10V5m6 14v-7m4 7H2"/><path d="M6 5l4-3 4 3"/></svg>',
    loan:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 20h16M6 17V8m4 9V8m4 9V8m4 9V8M3 8l9-5 9 5z"/></svg>',
    card:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14"/><path d="M3 10h18"/></svg>',
    doc:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 2h9l3 3v17H6zM14 2v5h5M9 12h6M9 16h6"/></svg>',
    shield:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-5"/></svg>',
    user:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></svg>',
    eye:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    bell:'<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>'
  };
  const nav=[
    ['Posición financiera',[['dashboard.html','dashboard',icons.home,'Posición global'],['accounts.html','accounts',icons.account,'Cuentas y tesorería'],['portfolio.html','portfolio',icons.chart,'Cartera e inversiones']]],
    ['Operativa',[['transfer.html','transfer',icons.transfer,'Pagos y transferencias'],['order.html','order',icons.order,'Órdenes de inversión'],['cards.html','cards',icons.card,'Tarjetas'],['financing.html','financing',icons.loan,'Financiación']]],
    ['Información y control',[['markets.html','markets',icons.globe,'Mercados'],['analytics.html','analytics',icons.chart,'Analítica y riesgo'],['documents.html','documents',icons.doc,'Documentación'],['security.html','security',icons.shield,'Seguridad'],['profile.html','profile',icons.user,'Perfil y preferencias']]]
  ];
  const pageNames={dashboard:'Posición global',accounts:'Cuentas y tesorería',portfolio:'Cartera e inversiones',transfer:'Pagos y transferencias',order:'Órdenes de inversión',cards:'Tarjetas',financing:'Financiación',markets:'Mercados globales',analytics:'Analítica y riesgo',documents:'Documentación',security:'Seguridad',profile:'Perfil y preferencias'};
  const logo=`<svg viewBox="0 0 315.9 85" aria-label="HSBC"><rect x="42.6" width="85" height="85" fill="#fff"/><polygon points="170.1,42.6 127.6,0 127.6,85.1" fill="#db0011"/><polygon points="85.1,42.6 127.6,0 42.6,0" fill="#db0011"/><polygon points="0,42.6 42.6,85.1 42.6,0" fill="#db0011"/><polygon points="85.1,42.6 42.6,85.1 127.6,85.1" fill="#db0011"/><text x="184" y="59" fill="#161616" font-family="Arial" font-size="47" font-weight="700">HSBC</text></svg>`;

  function shell(){
    const navHtml=nav.map(([group,items])=>`<div class="nav-group">${group}</div>${items.map(([href,id,icon,label])=>`<a class="nav-link ${id===page?'active':''}" href="${href}">${icon}<span>${label}</span></a>`).join('')}`).join('');
    document.body.insertAdjacentHTML('afterbegin',`
      <header class="app-header">
        <button class="icon-button hamburger" id="menuButton" aria-label="Abrir menú">${icons.menu}</button>
        <a class="header-brand" href="dashboard.html">${logo}<span>Private Banking</span></a>
        <div class="header-context"><h1>${pageNames[page]||'Global Wealth Portal'}</h1><div class="live-state"><i class="live-dot"></i><span>Sincronización activa</span></div></div>
        <div class="header-tools"><button class="icon-button privacy-button" id="privacyButton" aria-label="Activar modo privado">${icons.eye}</button><button class="icon-button" aria-label="Notificaciones">${icons.bell}</button><a class="user-chip" href="profile.html"><span class="user-avatar">AP</span><div><strong>${D.client.name}</strong><small>${D.client.tier}</small></div></a></div>
      </header>
      <aside class="sidebar" id="sidebar">${navHtml}<div class="nav-status"><strong>Servicios operativos</strong><span id="navClock">${D.asOf}</span><br>Mercados, custodia y pagos disponibles</div></aside><div class="menu-overlay" id="menuOverlay"></div>`);
    const main=$('#pageRoot');main.classList.add('app-main');main.innerHTML=`<div class="page" id="pageContent"></div>`;
    document.body.insertAdjacentHTML('beforeend',`<footer class="app-footer"><span>© 2026 HSBC Private Banking · Global Wealth Portal</span><span>España · Información legal · Privacidad · Seguridad</span></footer><div class="toast" id="toast"></div><div class="drawer" id="drawer"><div class="drawer-panel"><div class="drawer-head"><strong id="drawerTitle">Detalle</strong><button class="secondary-button" id="drawerClose">Cerrar</button></div><div class="drawer-body" id="drawerBody"></div></div></div>`);
  }
  function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2800)}
  function openDrawer(title,html){$('#drawerTitle').textContent=title;$('#drawerBody').innerHTML=html;$('#drawer').classList.add('open')}
  function closeDrawer(){$('#drawer').classList.remove('open')}
  function setupShell(){
    const side=$('#sidebar'),overlay=$('#menuOverlay');
    $('#menuButton')?.addEventListener('click',()=>{side.classList.add('open');overlay.classList.add('open')});
    overlay.addEventListener('click',()=>{side.classList.remove('open');overlay.classList.remove('open')});
    $('#drawerClose').addEventListener('click',closeDrawer);$('#drawer').addEventListener('click',e=>{if(e.target.id==='drawer')closeDrawer()});
    const privateOn=localStorage.getItem('gw-private')==='1';document.body.classList.toggle('private',privateOn);
    $('#privacyButton').addEventListener('click',()=>{const on=document.body.classList.toggle('private');localStorage.setItem('gw-private',on?'1':'0');toast(on?'Modo privado activado':'Importes visibles')});
    setInterval(()=>{$('#navClock').textContent=new Intl.DateTimeFormat('es-ES',{dateStyle:'short',timeStyle:'medium',timeZone:'Europe/Madrid'}).format(new Date())+' CEST'},1000);
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawer();side.classList.remove('open');overlay.classList.remove('open')}});
  }
  function setupLivePrices(){
    setInterval(()=>{
      D.markets.forEach(m=>{const move=(Math.random()-.495)*.0008;m.price*=1+move;m.day+=move*100;$$(`[data-live-price="${m.symbol}"]`).forEach(el=>{const decimals=m.price<10?4:m.price<100?2:2;el.textContent=fmt.num(m.price,decimals)});$$(`[data-live-day="${m.symbol}"]`).forEach(el=>{el.textContent=fmt.pct(m.day);el.classList.toggle('positive',m.day>=0);el.classList.toggle('negative',m.day<0)})});
      const pnl=D.markets.reduce((s,m)=>s+m.day,0)*285;$$('[data-live-pnl]').forEach(el=>{el.textContent=fmt.eur(D.totals.dayPnl+pnl);el.classList.toggle('positive',pnl>=-D.totals.dayPnl)});
    },1800);
  }
  function requireSession(){if(sessionStorage.getItem('gw-auth')!=='1'){location.replace('index.html');return false}return true}
  function init(){if(!requireSession())return;shell();setupShell();setupLivePrices();window.PageRenderers?.[page]?.($('#pageContent'));}
  window.GW={D,$,$$,fmt,icons,toast,openDrawer,closeDrawer,logo};
  document.addEventListener('DOMContentLoaded',init);
})();
