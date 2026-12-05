(function(){
var btn=document.querySelector('.menu-btn'),menu=document.getElementById('mobile-menu');
if(!btn||!menu){return;}
btn.addEventListener('click',function(){
var open=menu.classList.toggle('open');
btn.setAttribute('aria-expanded',open?'true':'false');
btn.innerHTML=open?'&#10005;':'&#9776;';
});
window.addEventListener('resize',function(){
if(window.innerWidth>900){menu.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.innerHTML='&#9776;';}
});
})();
