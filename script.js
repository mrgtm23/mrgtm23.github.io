const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
function closeMenu() {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded','false');
  toggle.querySelector('span').textContent='+';
}
toggle.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded',String(open));
  toggle.querySelector('span').textContent=open?'−':'+';
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus();}});
const links=[...nav.querySelectorAll('a')];
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting){
        links.forEach(a=>{const active=a.hash==='#'+entry.target.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
      }
    }
  },{rootMargin:'-18% 0px -62% 0px'});
  document.querySelectorAll('main section[id]').forEach(section=>observer.observe(section));
}

const themeToggle=document.querySelector('.theme-toggle');
let theme='dark';
try { if(localStorage.getItem('gautam-theme')==='light')theme='light'; } catch (_) {}
function renderTheme(){
  document.documentElement.dataset.theme=theme;
  themeToggle.setAttribute('aria-pressed',String(theme==='light'));
  themeToggle.setAttribute('aria-label',theme==='dark'?'Switch to light theme':'Switch to dark theme');
  themeToggle.querySelector('span').textContent=theme==='dark'?'☀':'☾';
  document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#10120e':'#f3f4eb';
}
renderTheme();
themeToggle.addEventListener('click',()=>{
  theme=theme==='dark'?'light':'dark';
  renderTheme();
  try { localStorage.setItem('gautam-theme',theme); } catch (_) {}
});
