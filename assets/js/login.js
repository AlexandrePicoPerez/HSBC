(function(){
  'use strict';
  const form=document.querySelector('#loginForm');
  const box=document.querySelector('#loginBox');
  const password=document.querySelector('#password');
  const reveal=document.querySelector('#revealPassword');
  const status=document.querySelector('#loadingStatus');
  const progress=document.querySelector('#loadingProgress');
  const steps=[
    ['Validando acceso seguro',22,480],
    ['Conectando con banca privada',48,650],
    ['Sincronizando posiciones y mercados',76,760],
    ['Preparando su posición consolidada',100,620]
  ];

  reveal.addEventListener('click',()=>{
    const hidden=password.type==='password';
    password.type=hidden?'text':'password';
    reveal.textContent=hidden?'Ocultar':'Mostrar';
  });

  form.addEventListener('submit',async e=>{
    e.preventDefault();
    box.classList.add('loading');
    form.querySelectorAll('input,button').forEach(el=>el.disabled=true);
    for(const [label,width,delay] of steps){
      status.textContent=label;
      progress.style.width=width+'%';
      await new Promise(resolve=>setTimeout(resolve,delay));
    }
    sessionStorage.setItem('gw-auth','1');
    location.href='dashboard.html';
  });
})();
