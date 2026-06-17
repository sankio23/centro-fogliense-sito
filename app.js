// Centro Fogliense — interazioni
document.addEventListener('DOMContentLoaded',function(){
 // header shrink
 var hd=document.querySelector('header');
 var onScroll=function(){ if(window.scrollY>40){hd.classList.add('shrink')}else{hd.classList.remove('shrink')} };
 window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

 // reveal on scroll
 var rev=document.querySelectorAll('.reveal');
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){e.target.classList.add('in'); io.unobserve(e.target)} })},{threshold:.12});
  rev.forEach(function(el){io.observe(el)});
 } else { rev.forEach(function(el){el.classList.add('in')}); }

 // count up
 var counters=document.querySelectorAll('[data-count]');
 var run=function(el){
  var end=parseFloat(el.dataset.count), suf=el.dataset.suffix||'', dur=1400, t0=null;
  var step=function(ts){ if(!t0)t0=ts; var p=Math.min((ts-t0)/dur,1); var ease=1-Math.pow(1-p,3);
   var val=end*ease; el.textContent=(end>=1000?Math.round(val).toLocaleString('it-IT'):Math.round(val))+suf; if(p<1)requestAnimationFrame(step) };
  requestAnimationFrame(step);
 };
 if('IntersectionObserver' in window){
  var io2=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){run(e.target); io2.unobserve(e.target)} })},{threshold:.5});
  counters.forEach(function(el){io2.observe(el)});
 } else { counters.forEach(function(el){el.textContent=el.dataset.count+(el.dataset.suffix||'')}); }

 // specialist search + filter
 var search=document.getElementById('specsearch');
 var cards=document.querySelectorAll('#specgrid .spec');
 var fbtns=document.querySelectorAll('.filters button');
 var curF='all';
 var apply=function(){
  var q=(search?search.value:'').trim().toLowerCase();
  var n=0;
  cards.forEach(function(c){
   var okF=(curF==='all'||c.dataset.area===curF);
   var okQ=(!q||c.dataset.name.indexOf(q)>-1);
   var show=okF&&okQ; c.style.display=show?'flex':'none'; if(show)n++;
  });
  var empty=document.getElementById('noresult'); if(empty)empty.style.display=n?'none':'block';
 };
 if(search)search.addEventListener('input',apply);
 fbtns.forEach(function(b){b.addEventListener('click',function(){fbtns.forEach(function(x){x.classList.remove('on')});b.classList.add('on');curF=b.dataset.f;apply()})});

 // hero quick search -> redirect
 var hs=document.getElementById('heroSearch');
 if(hs)hs.addEventListener('submit',function(e){e.preventDefault();var v=document.getElementById('heroQ').value.trim();location.href='specialisti.html'+(v?('?q='+encodeURIComponent(v)):'')});
 // prefill from query
 if(search){var m=location.search.match(/[?&]q=([^&]+)/); if(m){search.value=decodeURIComponent(m[1]).replace(/\+/g,' ');apply();}}

 // FAQ accordion
 document.querySelectorAll('.faq .q').forEach(function(q){
  q.addEventListener('click',function(){ var it=q.parentElement; it.classList.toggle('open'); });
 });

 // mobile menu close on click
 document.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){var t=document.getElementById('mtoggle'); if(t)t.checked=false})});
});

// v4 — animazioni extra
document.addEventListener('DOMContentLoaded',function(){
 // scroll progress bar
 var bar=document.createElement('div'); bar.className='scrollbar'; document.body.appendChild(bar);
 // back to top
 var top=document.createElement('button'); top.className='totop'; top.setAttribute('aria-label','Torna su'); top.innerHTML='↑'; document.body.appendChild(top);
 top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
 var prog=function(){
  var h=document.documentElement, sc=h.scrollTop||document.body.scrollTop, max=(h.scrollHeight-h.clientHeight)||1;
  bar.style.width=(sc/max*100)+'%';
  if(sc>520){top.classList.add('show')}else{top.classList.remove('show')}
 };
 window.addEventListener('scroll',prog,{passive:true}); prog();
 // stagger delays sui figli reveal delle griglie
 document.querySelectorAll('.grid, .team, .reviews, .features, .specs, .paths, .tech, .steps, .posts, .areas').forEach(function(g){
  var kids=g.querySelectorAll(':scope > .reveal'); kids.forEach(function(el,i){ el.style.transitionDelay=Math.min(i*70,420)+'ms' });
 });
 // lieve parallax sulla card hero
 var card=document.querySelector('.hero-card');
 if(card){ window.addEventListener('scroll',function(){ var y=window.scrollY; if(y<700) card.style.transform='translateY('+(y*0.05)+'px)'; },{passive:true}); }
});
