/* Services, durations and prices as listed on intshihair.com. Prices are before tax. */
var CATS=[
 ['braids','Braids','red-jumbo'],['boho','Goddess and boho','ginger-boho'],['french','French curls','french-curls'],
 ['cornrows','Feed-in cornrows','stitch-side'],['twists','Twists','senegalese-twists'],['locs','Locs','soft-locs'],
 ['bob','Bob','braids-beads'],['men','Men','men-twists'],['kids','Kids','passion-twists'],['care','Natural hair care','curly-crochet'],
 ['ponytails','Ponytails','cornrow-bun'],['installs','Weave, wigs and crochet','boho-waves'],['other','Refresh and other','highlight-curls']
];
var RAW={
bob:[['Large jumbo bob',69,100],['Medium short bob',120,150],['Smedium bob',120,200],['Small bob',120,250]],
braids:[
 ['Jumbo braids',60,120,'Black hair included'],
 ['Large knotless',120,180,'Black hair included. Any length up to butt length'],
 ['Bob medium braids',120,180,'Hair included'],
 ['Medium knotless braids, bra length',120,200,'Black hair included'],
 ['Medium mid back braids',120,225,'Black hair included'],
 ['Smedium bra length knotless braids',120,225],
 ['Medium bob braids with beads',120,250,'Hair included'],
 ['Smedium knotless',120,250,'Black hair included. Mid back. $50 extra for butt length'],
 ['Precii braids',120,275,'Hair included'],
 ['Alphie braids',120,285,'Hair included'],
 ['Medium lower back',120,285,'Hair included'],
 ['Medium butt length braids',120,300],
 ['Smedium braids, butt length',120,300,'Hair included'],
 ['Small knotless braids, lower back',120,300,'Black hair included. Any length up to lower back'],
 ['Medium thigh length',120,320],
 ['Smedium thigh length',120,350],
 ['Small knotless braids, butt length',120,375,'Black hair included'],
 ['Extra extra small braids',180,900],
 ['Medium parting for braiding',40,55,'$60 for smedium parting, $70 for small']],
french:[
 ['Small bob French curls',240,260,'Hair included'],
 ['Medium French curls',120,285,'Hair included'],
 ['Smedium French curls',360,300,'Box braids hair included'],
 ['Half cornrows, half French curls (smedium)',120,320,'Hair included'],
 ['Small French curls',300,350,'Knotless hair included. Message us for hair colour'],
 ['Abby French curls',240,450,'Hair included. Message us for your colour']],
boho:[
 ['Medium large island twist, lower back',180,200,'Human hair included'],
 ['Goddess boho bob',180,250],
 ['Medium large island twist, butt length',270,260,'Human hair included'],
 ['Bra length boho',180,275,'Hair included'],
 ['Medium boho, mid back',240,285,'Hair included'],
 ['Medium large boho, lower back',180,300,'Hair included'],
 ['Nadia braids',120,300,'Price is for 1 bundle of body wave blended hair. $350 for 2 bundles, $400 for 3'],
 ['Medium boho, lower back',240,350,'Comes with human hair curls. Message us for your colour'],
 ['Smedium island twist, lower back',300,350,'Hair included'],
 ['Medium island twist, lower back',300,350,'Human hair included'],
 ['Goddess braids, medium',300,350,'Black hair included. Lower back'],
 ['Smedium boho, mid back',240,360,'Hair included'],
 ['Medium island twist, up to butt length',360,380,'Human hair included'],
 ['Small island twist, lower back',300,400],
 ['Smedium boho, lower back',240,400,'Hair included'],
 ['Medium boho, butt length',240,420,'Comes with human hair curls. Message us for your colour'],
 ['Boho full human curls',330,500,'Comes in one size'],
 ['Smedium boho, butt length',240,500,'Hair included'],
 ['Medium island twist, thigh length',420,500,'Human hair included'],
 ['Butt length smedium boho',360,600,'Hair included (2 bundles)'],
 ['Smedium boho braids',460,850,'3 human hair bundles included. Message us for your colour']],
kids:[
 ['Kids medium large braids, mid back',120,120,'Black hair included. Ages 5 to 12. Medium size is $159'],
 ['Kids medium boho or goddess',180,180,'Hair included']],
locs:[
 ['Palm rolling locs',120,100,'Medium large $100, medium $130, smedium $160, small $190',1],
 ['Locs refreshing and styling',150,150],
 ['Medium large locs',140,150,'Hair not included'],
 ['Medium soft locs',120,200,'Hair not included'],
 ['Faux locs takedown',120,200,'No washing. Only for locs installed at Intshi'],
 ['Micro locs reloc',240,200],
 ['Smedium soft locs',240,220,'Hair not included'],
 ['Locs',300,285,'Hair included'],
 ['Goddess soft locs',120,350,'Hair included. Comes with human hair curls'],
 ['Medium goddess locs from scratch',300,500],
 ['Soft locs from scratch (women)',360,500,'Hair included'],
 ['Smedium goddess locs from scratch',500,700,'Hair included']],
men:[
 ['Medium men twist',145,100,'Extensions can be added for an extra fee'],
 ['Cornrows',90,100],
 ['Men single braids',60,100,'Hair not included'],
 ['Smedium men twist',180,120,'No hair added. Extensions can be added for an extra fee'],
 ['Reloc',80,120,'For locs with a low cut. $150 for a full head reloc'],
 ['Small men twist',180,150,'Extensions can be added for an extra fee'],
 ['4 barrels',100,150],
 ['Starter locs, gel method',180,150,'$100 to $150 depending on the length of your hair',1],
 ['Reloc and repair men locs',240,180],
 ['Starter locs, crochet method',300,350,'$270 to $400 for medium size, depending on length',1]],
care:[
 ['Trim (hair already blow dried)',40,35],
 ['Trim with blow dry',60,50],
 ['Medium cornrows for under a wig',40,50],
 ['Small cornrows for under a wig',60,80],
 ['Hair removal, wash, blow dry and medium cornrows',120,100],
 ['Silk press and trim',150,100]],
ponytails:[['Regular ponytail',120,120],['Ponytail with jumbo stitch braids',180,150,'The braids are at the front']],
twists:[
 ['Large twist',150,190,'Hair included'],
 ['Medium kinky twist bob',210,200],
 ['Small bob twist',330,220],
 ['Passion twist',30,250,'Hair not included'],
 ['Criss cross passion twist',300,250,'Hair not included'],
 ['Medium twist',180,250,'Black hair included. Up to lower back. $50 extra for butt length'],
 ['Medium twists with Marley hair',120,260,'Mid back, hair included. $300 for lower back, $350 for butt length'],
 ['Medium large half cornrows, half twist',270,285],
 ['Medium half cornrows, half twist',180,330],
 ['Small kinky twists',240,350],
 ['Micro twists',720,1000,'$200 extra for human hair']],
cornrows:[
 ['Medium large cornrow twist (women)',120,160],
 ['6 stitch braids',170,160],
 ['Medium feed-in cornrows',240,200],
 ['Pateo braids',200,200,'Hair included'],
 ['Half braids, half cornrows (medium large)',120,220],
 ['Smedium half braids, half cornrows',240,250,'Hair included. Up to lower back. $50 extra for butt length'],
 ['Cornrow ponytail',300,250],
 ['Bob half cornrows, half twist',120,250,'Hair included'],
 ['Large half braids with sew in',220,250],
 ['Medium stitched cornrows, all back',240,250,'Hair included, feed-in'],
 ['Small feed-in cornrows ponytail',240,260],
 ['Glow Fulani, medium',300,285,'Hair included. Done with French curls'],
 ['Fulani bob',120,300,'Hair included'],
 ['Winnie style',360,350,'Hair included'],
 ['Fulani braids',240,350,'Hair included. Can be freestyle'],
 ['Medium all back boho stitched cornrows',270,350,'Hair included']],
installs:[
 ['Quick weave',120,140],
 ['Crochet styles',120,150,'Hair not included'],
 ['Weave on',120,180,'Hair not included'],
 ['Medium pick and drop',180,180,'Hair not included. $220 for smedium, $250 for small'],
 ['Braided leave out sew in',200,200],
 ['Half cornrow, half sew in',240,250,'Hair included']],
other:[
 ['Parting service for medium braids',30,50,'$80 for smedium parting, $100 for small'],
 ['Half cornrows',100,60],
 ['Jumbo bantu knots',60,100,'Hair included'],
 ['Medium braid refresh',120,150]]
};
var SERVICES=[];
CATS.forEach(function(c){(RAW[c[0]]||[]).forEach(function(r,i){SERVICES.push({id:c[0]+'-'+i,cat:c[0],catName:c[1],name:r[0],min:r[1],price:r[2],note:r[3]||'',from:!!r[4]})})});
var DEPOSIT=30;
function fmtDur(m){var h=Math.floor(m/60),r=m%60;return (h?h+' hr'+(h>1?'s':''):'')+(h&&r?' ':'')+(r?r+' min':'')}
function fmtPrice(s){return (s.from?'from ':'')+'$'+s.price.toLocaleString('en-CA')}
function svc(id){for(var i=0;i<SERVICES.length;i++)if(SERVICES[i].id===id)return SERVICES[i];return null}

(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
window.dataLayer=window.dataLayer||[];
function track(ev,data){var o={event:ev};for(var k in data)o[k]=data[k];window.dataLayer.push(o)}
var store={get:function(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

requestAnimationFrame(function(){requestAnimationFrame(function(){document.body.classList.add('ready')})});

/* header */
var top=$('.top'),nav=$('#nav'),burger=$('.burger');
addEventListener('scroll',function(){top.classList.toggle('stuck',scrollY>8)},{passive:true});
function menu(o){nav.style.setProperty('--navtop',top.getBoundingClientRect().bottom+'px');nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)}
burger.addEventListener('click',function(){menu(!nav.classList.contains('open'))});
addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});

/* gentle reveal for a few blocks */
if('IntersectionObserver' in window&&!calm){var io=new IntersectionObserver(function(es){es.forEach(function(e,i){if(e.isIntersecting){e.target.style.transitionDelay=(i*70)+'ms';e.target.classList.add('seen');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});$$('.rv').forEach(function(el){io.observe(el)})}
else $$('.rv').forEach(function(el){el.classList.add('seen')});

/* headings rise from a mask; gallery and lists arrive in sequence */
var IO2='IntersectionObserver' in window&&!calm;
(function(){var hs=$$('main h2').filter(function(h){return !h.closest('.sum,.card,.group,.pane')});
  if(!IO2)return;hs.forEach(function(h){h.classList.add('mask')});
  var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('seen');o.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});
  hs.forEach(function(h){o.observe(h)});
})();

/* hero: photos drift with the pointer, numbers count up */
(function(){var c=$('#cluster'),h=$('#hero');if(!c||calm)return;
  h.addEventListener('pointermove',function(e){var r=h.getBoundingClientRect();c.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));c.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3))});
  h.addEventListener('pointerleave',function(){c.style.setProperty('--mx',0);c.style.setProperty('--my',0)});
})();
(function(){var n=$$('#nums dd');if(!n.length||calm)return;setTimeout(function(){n.forEach(function(el){var to=+el.dataset.n,d=+(el.dataset.d||0),pre=el.dataset.p||'',t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1400);k=1-Math.pow(1-k,3);el.textContent=pre+(to*k).toFixed(d);if(k<1)requestAnimationFrame(f)})(t0)})},500)})();

/* pinned reel: the row of photos travels sideways as the page scrolls */
(function(){var reel=$('#reel');if(!reel)return;var track=$('#reel-track'),bar=$('#reel-bar');
  var R=[['red-jumbo','Braids','braids'],['ginger-boho','Goddess and boho','boho'],['stitch-side','Feed-in cornrows','cornrows'],['french-curls','French curls','french'],['soft-locs','Locs','locs'],['senegalese-twists','Twists','twists'],['men-twists','Men','men'],['braids-beads','Bob','bob'],['cornrow-bun','Ponytails','ponytails'],['boho-waves','Weave, wigs and crochet','installs']];
  track.innerHTML=R.map(function(r){var i=catInfo(r[2]);return '<li><a href="services.html#'+r[2]+'"><div class="ph"><img src="assets/'+r[0]+'.webp" alt="'+r[1]+' by Intshi Hair" loading="lazy"></div><b>'+r[1]+'<small>from $'+i.min+'</small></b></a></li>'}).join('');
  var max=0,pin=false;
  function size(){pin=innerWidth>960&&!calm;reel.classList.toggle('native',!pin);if(!pin){reel.style.height='';track.style.transform='';return}max=Math.max(0,track.scrollWidth-innerWidth);reel.style.height=(innerHeight-68+max)+'px';upd()}
  function upd(){if(!pin)return;var r=reel.getBoundingClientRect(),p=Math.max(0,Math.min(1,(68-r.top)/max));track.style.transform='translate3d('+(-p*max).toFixed(1)+'px,0,0)';bar.style.transform='scaleX('+p.toFixed(3)+')'}
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',size);addEventListener('load',size);size();
})();

/* braid draws itself across the three steps */
(function(){var b=$('#braid');if(!b)return;var W=1160,A=17,L=96,cols=['#A9741C','#1F1613','#E7A9B6'],h='';
  cols.forEach(function(c,k){var d='';for(var x=0;x<=W;x+=6){var y=30+A*Math.sin(x/L*2*Math.PI+k*2*Math.PI/3);d+=(x?'L':'M')+x+' '+y.toFixed(1)}h+='<path d="'+d+'" stroke="'+c+'" pathLength="1"/>'});b.innerHTML=h;
  function upd(){var r=b.getBoundingClientRect();b.style.setProperty('--p',Math.max(0,Math.min(1,(innerHeight*.9-r.top)/(innerHeight*.55))).toFixed(3))}
  if(calm){b.style.setProperty('--p',1);return}addEventListener('scroll',upd,{passive:true});upd();
})();

/* studio photo moves a little slower than the page */
(function(){var room=$('#room');if(!room||calm)return;var im=$('img',room);function upd(){var r=room.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;im.style.transform='translateY('+((r.top/innerHeight)*-8).toFixed(2)+'%)'}addEventListener('scroll',upd,{passive:true});upd()})();

(function(){var f=$('#faces');if(!f)return;var n=['curls-smile','stitch-side','passion-twists','cornrow-bun','men-twists','fulani-curls','curly-crochet','highlight-curls','red-jumbo','french-curls','soft-locs','braids-beads'];var h=n.map(function(x){return '<img src="assets/'+x+'-s.webp" alt="" loading="lazy">'}).join('');f.innerHTML=h+h})();

/* phone: a book button that stays within reach */
(function(){if($('#pane'))return;var m=document.createElement('div');m.className='mbar';m.innerHTML='<a class="btn glow" href="book.html">Book an appointment</a>';document.body.appendChild(m);addEventListener('scroll',function(){m.classList.toggle('show',scrollY>500)},{passive:true})})();

function catInfo(id){var l=SERVICES.filter(function(s){return s.cat===id&&!/parting/i.test(s.name)});return {n:l.length,min:Math.min.apply(null,l.map(function(s){return s.price}))}}

/* home: category tiles */
var cats=$('#cats');
if(cats){cats.innerHTML=CATS.map(function(c){var i=catInfo(c[0]);return '<a class="cat" href="services.html#'+c[0]+'" data-img="'+c[2]+'" data-n="'+c[1]+'"><img src="assets/'+c[2]+'-s.webp" alt="" loading="lazy"><b>'+c[1]+'</b><small>'+i.n+' styles, from $'+i.min+'</small></a>'}).join('');
  var pvi=$('#pv-img'),pvc=$('#pv-cap'),cur='red-jumbo',tm;CATS.forEach(function(c){var im=new Image();im.src='assets/'+c[2]+'.webp'});
  var show=function(a){if(!pvi||a.dataset.img===cur)return;cur=a.dataset.img;clearTimeout(tm);pvi.style.opacity=0;tm=setTimeout(function(){pvi.src='assets/'+cur+'.webp';pvc.textContent=a.dataset.n;pvi.style.opacity=1},180)};
  $$('.cat',cats).forEach(function(c,i){c.style.transitionDelay=(i*45)+'ms, '+(i*45)+'ms, 0ms, 0ms'});if(IO2){var so=new IntersectionObserver(function(es){if(es[0].isIntersecting){cats.classList.add('seen');so.disconnect();setTimeout(function(){$$('.cat',cats).forEach(function(c){c.style.transitionDelay=''})},1400)}},{rootMargin:'0px 0px -15% 0px'});so.observe(cats)}else cats.classList.add('seen');
  cats.addEventListener('mouseover',function(e){var a=e.target.closest('.cat');if(a)show(a)});cats.addEventListener('focusin',function(e){var a=e.target.closest('.cat');if(a)show(a)})}
/* reviews rotate */
(function(){var q=$$('#quotes figure'),d=$$('#dots button');if(!q.length)return;var i=0,t;function set(n){i=n;q.forEach(function(f,k){f.classList.toggle('on',k===n)});d.forEach(function(b,k){b.classList.toggle('on',k===n)})}
  function play(){clearInterval(t);if(!calm)t=setInterval(function(){set((i+1)%q.length)},5200)}
  d.forEach(function(b,k){b.addEventListener('click',function(){set(k);play()})});play()})();

/* services menu */
(function(){var box=$('#menu');if(!box)return;var q=$('#q'),chips=$('#chips'),cat=(location.hash||'').slice(1);if(!CATS.some(function(c){return c[0]===cat}))cat='';
  chips.innerHTML='<button class="chip" data-c="">All styles</button>'+CATS.map(function(c){return '<button class="chip" data-c="'+c[0]+'">'+c[1]+'</button>'}).join('');
  function draw(){var t=q.value.trim().toLowerCase(),html='',n=0,ri=0;
    $$('.chip',chips).forEach(function(b){var on=b.dataset.c===cat;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
    CATS.forEach(function(c){if(cat&&c[0]!==cat)return;var l=SERVICES.filter(function(s){return s.cat===c[0]&&(!t||(s.name+' '+s.note+' '+s.catName).toLowerCase().indexOf(t)>-1)});if(!l.length)return;n+=l.length;
      html+='<div class="group" id="g-'+c[0]+'"><h2>'+c[1]+' <small>'+l.length+(l.length>1?' styles':' style')+'</small></h2>'+l.map(function(s){return '<div class="row" style="--i:'+(ri++)+'"><div><b>'+esc(s.name)+'</b>'+(s.note?'<small>'+esc(s.note)+'</small>':'')+'</div><span class="d">'+fmtDur(s.min)+'</span><span class="p">'+fmtPrice(s)+'</span><a class="btn sm" href="book.html?s='+s.id+'">Book</a></div>'}).join('')+'</div>'});
    box.innerHTML=n?html:'<p class="none">No style matches "'+esc(q.value)+'". Try a shorter word, or <a class="link" href="tel:+14036673785">call 403-667-3785</a>.</p>'}
  chips.addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;cat=b.dataset.c;history.replaceState(null,'',cat?'#'+cat:location.pathname);draw();b.scrollIntoView({inline:'center',block:'nearest',behavior:calm?'auto':'smooth'})});
  var tm;q.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(function(){draw();if(q.value.trim().length>2)track('search',{search_term:q.value.trim()})},120)});
  draw();var on=$('.chip.on',chips);if(on&&cat)on.scrollIntoView({inline:'center',block:'nearest'});
})();

/* gallery */
(function(){var g=$('#gal');if(!g)return;
  var G=[['ginger-boho','Goddess and boho','boho'],['stitch-side','Feed-in cornrows','cornrows'],['curls-smile','French curls','french'],['men-twists','Men','men'],['red-jumbo','Braids','braids'],['cornrow-bun','Ponytails','ponytails'],['soft-locs','Locs','locs'],['braids-beads','Bob','bob'],['passion-twists','Twists','twists'],['french-curls','French curls','french'],['fulani-curls','Feed-in cornrows','cornrows'],['senegalese-twists','Twists','twists'],['boho-waves','Goddess and boho','boho'],['men-cornrows','Men','men'],['highlight-curls','Braids','braids'],['curly-crochet','Weave, wigs and crochet','installs']];
  g.innerHTML=G.map(function(x){return '<figure><img src="assets/'+x[0]+'.webp" alt="'+x[1]+' style by Intshi Hair" loading="lazy"><a href="services.html#'+x[2]+'"><figcaption>'+x[1]+'</figcaption></a></figure>'}).join('');
  var figs=$$('figure',g);if(IO2){var go=new IntersectionObserver(function(es){es.forEach(function(e,k){if(e.isIntersecting){e.target.style.transitionDelay=(k*80)+'ms';e.target.classList.add('seen');go.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});figs.forEach(function(f){go.observe(f)})}else figs.forEach(function(f){f.classList.add('seen')});
})();

/* ---------- booking ---------- */
(function(){var pane=$('#pane');if(!pane)return;var sum=$('#sum'),prog=$$('#prog li');
  var MON=['January','February','March','April','May','June','July','August','September','October','November','December'],DOW=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  var st={step:1,id:null,date:null,time:null,cat:'',q:'',f:{}};
  var m=/[?&]s=([\w-]+)/.exec(location.search);if(m&&svc(m[1])){st.id=m[1];st.step=2}
  var today=new Date();today.setHours(0,0,0,0);var view=new Date(today.getFullYear(),today.getMonth(),1);
  function key(d){return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
  function rnd(n){var x=Math.sin(n*9301+49297)*233280;return x-Math.floor(x)}
  /* sample availability, the same for everyone so the demo is repeatable */
  function slotsFor(d){if(d<=today)return [];var n=d.getFullYear()*372+d.getMonth()*31+d.getDate();if(rnd(n)<.22)return [];var s=svc(st.id),base=s&&s.min>=300?[540,600,660]:[540,630,720,810,900,990];return base.filter(function(t,i){return rnd(n*7+i)>.38})}
  function t12(t){var h=Math.floor(t/60),mm=t%60;return ((h+11)%12+1)+':'+(mm<10?'0':'')+mm+(h<12?' am':' pm')}
  function nice(d){return DOW[d.getDay()]+', '+MON[d.getMonth()]+' '+d.getDate()}

  function drawSum(){var s=svc(st.id);if(!s){sum.innerHTML='<h2>Your booking</h2><p class="sum-empty">Pick a style to see the price, the time it takes and what is due today.</p>';return}
    var c=CATS.filter(function(c){return c[0]===s.cat})[0];
    sum.innerHTML='<img src="assets/'+c[2]+'-s.webp" alt=""><h2>Your booking</h2><dl><div><dt>Style</dt><dd>'+esc(s.name)+'</dd></div><div><dt>Takes about</dt><dd>'+fmtDur(s.min)+'</dd></div>'+(st.date&&st.time!=null?'<div><dt>When</dt><dd>'+nice(st.date)+'<br>'+t12(st.time)+'</dd></div>':'')+'<div><dt>Price</dt><dd>'+fmtPrice(s)+'</dd></div></dl><dl class="tot"><div class="due"><dt>Due today</dt><dd>$'+DEPOSIT+' deposit</dd></div><div><dt>At your appointment</dt><dd>'+(s.from?'from ':'')+'$'+(s.price-DEPOSIT).toLocaleString('en-CA')+' + tax</dd></div></dl>'+(s.note?'<p class="small">'+esc(s.note)+'</p>':'')}

  function go(n){st.step=n;draw();var y=$('.book').getBoundingClientRect().top+scrollY-80;if(scrollY>y)scrollTo({top:y,behavior:calm?'auto':'smooth'})}
  function draw(){prog.forEach(function(li,i){li.className=i+1<st.step?'done':i+1===st.step?'now':''});if(st.step===5)prog.forEach(function(li){li.className='done'});
    pane.innerHTML='<div class="pane">'+[null,s1,s2,s3,s4,s5][st.step]()+'</div>';drawSum();after()}

  function s1(){return '<h1>Choose your style</h1><p>Search or pick a category. Prices are before tax.</p><div class="search" style="max-width:none"><input id="bq" type="search" placeholder="Search a style, like knotless or boho" value="'+esc(st.q)+'" aria-label="Search styles" autocomplete="off"></div><div class="chips" id="bchips" style="margin-bottom:16px"><button class="chip'+(st.cat?'':' on')+'" data-c="">All</button>'+CATS.map(function(c){return '<button class="chip'+(st.cat===c[0]?' on':'')+'" data-c="'+c[0]+'">'+c[1]+'</button>'}).join('')+'</div><div id="blist"></div>'}
  function list(){var t=st.q.trim().toLowerCase(),l=SERVICES.filter(function(s){return (!st.cat||s.cat===st.cat)&&(!t||(s.name+' '+s.note+' '+s.catName).toLowerCase().indexOf(t)>-1)});
    $('#blist').innerHTML=l.length?l.map(function(s){return '<button class="pick" data-id="'+s.id+'"><span><b>'+esc(s.name)+'</b><small>'+(st.cat?'':s.catName+', ')+fmtDur(s.min)+(s.note?'. '+esc(s.note):'')+'</small></span><span class="p">'+fmtPrice(s)+'</span></button>'}).join(''):'<p class="none">No style matches. Try a shorter word.</p>'}

  function s2(){var s=svc(st.id);return '<button class="back" data-go="1">‹ Change style</button><h1>Pick a day and time</h1><p>'+esc(s.name)+' takes about '+fmtDur(s.min)+'.</p><div class="cal"><div class="cal-top"><b id="cal-m"></b><span><button id="cal-p" aria-label="Previous month">‹</button><button id="cal-n" aria-label="Next month">›</button></span></div><div class="cal-grid" id="cal-g"></div></div><div id="slots"></div><p class="sample">Sample availability for this demo. The live version reads the real calendar.</p><p style="margin-top:22px"><button class="btn" id="to3" disabled>Continue</button></p>'}
  function cal(){var y=view.getFullYear(),mo=view.getMonth(),first=new Date(y,mo,1).getDay(),days=new Date(y,mo+1,0).getDate(),h='SMTWTFS'.split('').map(function(d){return '<span>'+d+'</span>'}).join('');
    $('#cal-m').textContent=MON[mo]+' '+y;for(var i=0;i<first;i++)h+='<i></i>';
    for(var d=1;d<=days;d++){var dt=new Date(y,mo,d),open=slotsFor(dt).length>0,on=st.date&&key(st.date)===key(dt);h+='<button class="day'+(open?' open':'')+(on?' on':'')+'" data-d="'+d+'"'+(open?'':' disabled')+' aria-label="'+nice(dt)+(open?'':', no openings')+'">'+d+'</button>'}
    $('#cal-g').innerHTML=h;$('#cal-p').disabled=y===today.getFullYear()&&mo===today.getMonth();var lim=new Date(today.getFullYear(),today.getMonth()+2,1);$('#cal-n').disabled=view>=lim;
    var sl=$('#slots');if(st.date){var ts=slotsFor(st.date);sl.innerHTML='<p class="slots-h">'+nice(st.date)+'</p><div class="slots">'+ts.map(function(t){return '<button class="slot'+(st.time===t?' on':'')+'" data-t="'+t+'">'+t12(t)+'</button>'}).join('')+'</div>'}else sl.innerHTML='';
    $('#to3').disabled=!(st.date&&st.time!=null)}

  function s3(){var f=st.f;return '<button class="back" data-go="2">‹ Change time</button><h1>Your details</h1><p>We use these to confirm your appointment and send a reminder.</p><form class="form" id="f3" novalidate><div class="f2"><label class="f">Full name<input name="name" autocomplete="name" value="'+esc(f.name||'')+'" required></label><label class="f">Mobile number<input name="tel" type="tel" autocomplete="tel" value="'+esc(f.tel||'')+'" required></label></div><label class="f">Email<input name="email" type="email" autocomplete="email" value="'+esc(f.email||'')+'" required></label><label class="f">Anything we should know? <span>Optional. Hair colour, length, allergies.</span><textarea name="notes">'+esc(f.notes||'')+'</textarea></label><div class="agree"><label><input type="checkbox" name="a1" required><span>I will arrive with my hair detangled.</span></label><label><input type="checkbox" name="a2" required><span>I understand the style cannot be changed on the day.</span></label><label><input type="checkbox" name="a3" required><span>I understand the $30 deposit is non-refundable and comes off my total.</span></label></div><p class="err" id="e3" role="alert" hidden></p><p><button class="btn" type="submit">Continue to deposit</button></p></form>'}

  function s4(){var s=svc(st.id);return '<button class="back" data-go="3">‹ Change details</button><h1>Pay the deposit</h1><p>$'+DEPOSIT+' holds '+nice(st.date)+' at '+t12(st.time)+' for you. The rest is paid at your appointment.</p><div class="paybox"><b>Secure card form goes here</b>In the live version this is the payment provider\'s own card field, so card numbers never touch the site. This demo takes no payment.</div><p style="margin-top:22px"><button class="btn" id="pay">Pay $'+DEPOSIT+' deposit and book</button></p><p class="sample">Demo only. Nothing is charged and nothing is sent.</p>'}

  function s5(){var s=svc(st.id),b=st.done;return '<div class="okmark"><svg viewBox="0 0 28 28"><path d="M6 14.5l5.5 5.5L22 8.500"/></svg></div><h1>You\'re booked, '+esc(st.f.name.split(' ')[0])+'.</h1><p>'+esc(s.name)+' on '+nice(st.date)+' at '+t12(st.time)+'. Reference '+b.ref+'.</p><ul class="next"><li>A confirmation goes to '+esc(st.f.tel)+' and '+esc(st.f.email)+' straight away.</li><li>A reminder arrives 24 hours before, with a link to reschedule.</li><li>The studio is at 121 14 Street NW, Calgary. Please arrive with your hair detangled.</li><li>You pay the balance of '+(s.from?'from ':'')+'$'+(s.price-DEPOSIT)+' plus tax at your appointment.</li></ul><p style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="ics">Add to calendar</button><a class="btn line" href="owner.html">See what the owner sees</a></p><p class="sample">Demo only. No booking was made and no messages were sent.</p>'}

  function after(){
    if(st.step===1){list();var bq=$('#bq');bq.addEventListener('input',function(){st.q=bq.value;list()});
      $('#bchips').addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;st.cat=b.dataset.c;$$('#bchips .chip').forEach(function(x){x.classList.toggle('on',x===b)});list()});
      $('#blist').addEventListener('click',function(e){var b=e.target.closest('.pick');if(!b)return;st.id=b.dataset.id;st.date=null;st.time=null;var s=svc(st.id);track('view_item',{item_name:s.name,item_category:s.catName,value:s.price,currency:'CAD'});go(2)})}
    if(st.step===2){if(!st.date){var dim=new Date(view.getFullYear(),view.getMonth()+1,0).getDate(),any=false;for(var dd=1;dd<=dim;dd++)if(slotsFor(new Date(view.getFullYear(),view.getMonth(),dd)).length){any=true;break}if(!any)view=new Date(view.getFullYear(),view.getMonth()+1,1)}cal();
      $('#cal-g').addEventListener('click',function(e){var b=e.target.closest('.day');if(!b||b.disabled)return;st.date=new Date(view.getFullYear(),view.getMonth(),+b.dataset.d);st.time=null;cal();drawSum()});
      $('#slots').addEventListener('click',function(e){var b=e.target.closest('.slot');if(!b)return;st.time=+b.dataset.t;cal();drawSum()});
      $('#cal-p').addEventListener('click',function(){view=new Date(view.getFullYear(),view.getMonth()-1,1);cal()});
      $('#cal-n').addEventListener('click',function(){view=new Date(view.getFullYear(),view.getMonth()+1,1);cal()});
      $('#to3').addEventListener('click',function(){var s=svc(st.id);track('begin_checkout',{item_name:s.name,value:DEPOSIT,currency:'CAD'});go(3)})}
    if(st.step===3){var f=$('#f3');f.addEventListener('submit',function(e){e.preventDefault();var d={name:f.name.value.trim(),tel:f.tel.value.trim(),email:f.email.value.trim(),notes:f.notes.value.trim()},er=$('#e3'),msg='';st.f=d;
      if(!d.name)msg='Add your name.';else if(d.tel.replace(/\D/g,'').length<10)msg='Add a mobile number with area code.';else if(!/^\S+@\S+\.\S+$/.test(d.email))msg='Check the email address.';else if(!(f.a1.checked&&f.a2.checked&&f.a3.checked))msg='Tick all three boxes to continue.';
      if(msg){er.textContent=msg;er.hidden=false;return}go(4)})}
    if(st.step===4)$('#pay').addEventListener('click',function(){var s=svc(st.id),ref='IN-'+(1000+Math.floor(rnd(Date.now()%100000)*9000));st.done={ref:ref};
      var all=store.get('intshi-demo-bookings',[]);all.push({ref:ref,name:st.f.name,svc:s.name,min:s.min,price:s.price,date:nice(st.date),time:t12(st.time),at:Date.now()});store.set('intshi-demo-bookings',all.slice(-6));
      track('purchase',{transaction_id:ref,value:DEPOSIT,currency:'CAD',items:[{item_name:s.name,item_category:s.catName,price:s.price}]});go(5)});
    if(st.step===5)$('#ics').addEventListener('click',function(){var s=svc(st.id),a=new Date(st.date);a.setMinutes(st.time);var z=new Date(a.getTime()+s.min*60000),p=function(d){return d.getFullYear()+('0'+(d.getMonth()+1)).slice(-2)+('0'+d.getDate()).slice(-2)+'T'+('0'+d.getHours()).slice(-2)+('0'+d.getMinutes()).slice(-2)+'00'};
      var ics='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Intshi Hair//Booking//EN\r\nBEGIN:VEVENT\r\nUID:'+st.done.ref+'@intshihair\r\nDTSTART:'+p(a)+'\r\nDTEND:'+p(z)+'\r\nSUMMARY:Intshi Hair: '+s.name+'\r\nLOCATION:121 14 Street NW, Calgary\r\nEND:VEVENT\r\nEND:VCALENDAR';
      var l=document.createElement('a');l.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));l.download='intshi-hair-appointment.ics';document.body.appendChild(l);l.click();l.remove()});
  }
  pane.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(b)go(+b.dataset.go)});
  draw();
})();

/* ---------- owner view ---------- */
(function(){var box=$('#today');if(!box)return;var d=new Date();
  $('#o-date').textContent=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d.getDay()]+', '+['January','February','March','April','May','June','July','August','September','October','November','December'][d.getMonth()]+' '+d.getDate();
  var T=[['9:00 am','Amara O.','Medium knotless braids, bra length',120,200],['11:30 am','Priya S.','Medium boho, mid back',240,285],['12:00 pm','Devon M.','Medium men twist',145,100],['3:30 pm','Lola A.','Fulani braids',240,350],['4:00 pm','Zainab K.','Kids medium large braids, mid back',120,120]];
  var mine=store.get('intshi-demo-bookings',[]);
  var hrs=T.reduce(function(a,t){return a+t[3]},0)/60,val=T.reduce(function(a,t){return a+t[4]},0);
  $('#stats').innerHTML=[['Appointments today',T.length,'across the team'],['Booked value today','$'+val.toLocaleString('en-CA'),'before tax'],['Deposits this week','$'+(23+mine.length)*30,(23+mine.length)+' bookings'],['Messages you sent','0','all automatic']].map(function(s){return '<div class="stat"><span>'+s[0]+'</span><b>'+s[1]+'</b><small>'+s[2]+'</small></div>'}).join('');
  box.innerHTML=T.map(function(t){return '<div class="appt"><time>'+t[0]+'</time><div><b>'+t[1]+'</b><small>'+t[2]+', '+fmtDur(t[3])+'</small></div><span class="tag">Deposit paid</span></div>'}).join('')+
   (mine.length?'<h2 style="margin-top:26px">New bookings</h2><p class="muted small" style="margin-bottom:12px">Made in this demo, on this device.</p>'+mine.slice().reverse().map(function(b,i){return '<div class="appt'+(i===0&&Date.now()-b.at<120000?' fresh':'')+'"><time>'+esc(b.time)+'</time><div><b>'+esc(b.name)+'</b><small>'+esc(b.svc)+', '+esc(b.date)+'</small></div><span class="tag new">New, $30 paid</span></div>'}).join(''):'<p class="muted small" style="margin-top:18px">Make a booking in the demo and it appears here. <a class="link" href="book.html">Try it</a></p>');
  $('#need').innerHTML=[['A client booking Abby French curls asked about hair colour','Reply'],['One client asked to move Friday at 2:30 pm','Review']].map(function(n){return '<li><span>'+n[0]+'</span><button class="btn sm line">'+n[1]+'</button></li>'}).join('');
  $('#auto').innerHTML=[['Booking confirmation','Text and email, the moment they book'],['Deposit collection','$30 taken at booking, not chased afterwards'],['Reminder','24 hours before, with a reschedule link'],['Policy sign-off','Detangled hair, no style changes, deposit terms'],['Review request','A Google review link the day after']].map(function(a){return '<li><span>'+a[0]+'<small>'+a[1]+'</small></span><button class="sw" role="switch" aria-checked="true" aria-label="'+a[0]+'"></button></li>'}).join('');
  $('#auto').addEventListener('click',function(e){var s=e.target.closest('.sw');if(s)s.setAttribute('aria-checked',s.getAttribute('aria-checked')!=='true')});
})();
})();
