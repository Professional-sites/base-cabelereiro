
import { SITE } from './config.js';

const $ = (sel, el=document) => el.querySelector(sel);

function initHeader(){
  const btn = $('#hamburger');
  const nav = $('#mainNav');
  if(!btn || !nav) return;
  btn.addEventListener('click', ()=>{
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

function initFooter(){
  $('#year') && ($('#year').textContent = new Date().getFullYear());
  const w = $('#footer-whats');
  if(w){
    const msg = encodeURIComponent('Olá! Vim pelo site da Barbearia Premium e gostaria de agendar.');
    w.href = `https://wa.me/${SITE.telefoneWhatsApp.replace(/[^\d]/g,'')}?text=${msg}`;
  }
  $('#footer-endereco') && ($('#footer-endereco').textContent = SITE.endereco);
  const em = $('#footer-email'); if(em){ em.href = `mailto:${SITE.email}`; em.textContent = SITE.email; }
  const ig = $('#footer-ig'); if(ig){ ig.href = SITE.instagram; }
}

function applyQueryPrefill(){
  const url = new URL(location.href);
  const servico = url.searchParams.get('servico');
  if(servico && $('#servico')){
    const opt = Array.from($('#servico').options).find(o => o.value === servico);
    if(opt){ $('#servico').value = servico; }
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  initHeader();
  initFooter();
  applyQueryPrefill();
});
