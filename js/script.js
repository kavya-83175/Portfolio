/* ========== THEME TOGGLE ========== */
var root=document.documentElement,tbtn=document.getElementById('theme');
function setTheme(t){root.setAttribute('data-theme',t);tbtn.textContent=t==='dark'?'Light':'Dark';tbtn.setAttribute('aria-label','Switch to '+(t==='dark'?'light':'dark')+' theme')}
try{var saved=localStorage.getItem('theme');if(saved==='light'||saved==='dark')setTheme(saved)}catch(e){}
tbtn.addEventListener('click',function(){var t=root.getAttribute('data-theme')==='dark'?'light':'dark';setTheme(t);try{localStorage.setItem('theme',t)}catch(e){}});
/* ========== FOOTER YEAR ========== */
document.getElementById('yr').textContent=new Date().getFullYear();
/* ========== MOBILE MENU ========== */
var menu=document.getElementById('menu'),links=document.getElementById('links');
menu.addEventListener('click',function(){var o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
links.addEventListener('click',function(){links.classList.remove('open');menu.setAttribute('aria-expanded','false')});
/* ========== CONTACT FORM (opens mail app) ========== */
document.getElementById('contactForm').addEventListener('submit',function(ev){
 ev.preventDefault();
 var n=document.getElementById('n').value,e=document.getElementById('e').value,m=document.getElementById('m').value;
 location.href='mailto:24B11DS151@adityauniversity.in?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(m+'\n\nFrom: '+n+' ('+e+')');
});
