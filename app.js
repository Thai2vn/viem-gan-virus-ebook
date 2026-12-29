(function(){'use strict';
var $=function(s){return document.querySelector(s)},R=document.documentElement,S={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
// mục lục
var toc=$('#toc'),shade=$('#shade'),bT=$('#bToc');
function open(v){toc.classList.toggle('on',v);shade.hidden=!v;bT.setAttribute('aria-expanded',v);if(v){var c=toc.querySelector('[aria-current]');if(c)c.scrollIntoView({block:'center'});$('#bClose').focus()}else bT.focus()}
bT.onclick=function(){open(true)};$('#bClose').onclick=shade.onclick=function(){open(false)};
if(matchMedia('(min-width:1180px)').matches){var cur=toc.querySelector('[aria-current]');if(cur)toc.scrollTop=cur.offsetTop-200}
// cỡ chữ, màu nền
var set=$('#set'),bS=$('#bSet');function so(v){set.hidden=!v;bS.setAttribute('aria-expanded',v)}
bS.onclick=function(e){e.stopPropagation();so(set.hidden)};document.addEventListener('click',function(e){if(!set.contains(e.target))so(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!set.hidden)so(false);if(toc.classList.contains('on'))open(false)}});
function th(){var t=S.get('vgv_theme');set.querySelectorAll('[data-th]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.th===t)})}th();
set.onclick=function(e){var b=e.target;if(b.dataset.th){R.dataset.theme=b.dataset.th;S.set('vgv_theme',b.dataset.th);th()}
 if(b.dataset.fs){var f=parseFloat(getComputedStyle(R).getPropertyValue('--fs'))+1.5*b.dataset.fs;f=Math.min(28,Math.max(14,f));R.style.setProperty('--fs',f+'px');S.set('vgv_fs',f)}};
// chỗ đang đọc
var i=document.body.dataset.i,prog=$('#prog'),tk=0,me=location.pathname.split('/').pop();
function pos(){tk=0;var m=R.scrollHeight-innerHeight,p=m>0?scrollY/m:0;prog.style.transform='scaleX('+p+')';if(i!==undefined)S.set('vgv_last',JSON.stringify([me,document.body.dataset.t,p]))}
if(i!==undefined){var l=null,tiep=/tiep=1/.test(location.search);try{l=JSON.parse(S.get('vgv_last'))}catch(e){}
 if(tiep&&l&&l[0]===me&&!location.hash&&l[2]>.01)addEventListener('load',function(){scrollTo(0,l[2]*(R.scrollHeight-innerHeight))});
 addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(pos)},{passive:true});if(!tiep)pos()}
else{var g=$('#go'),z=null;try{z=JSON.parse(S.get('vgv_last'))}catch(e){}if(g&&z&&/^[\w-]+\.html$/.test(z[0])){g.href=z[0]+'?tiep=1';g.textContent='Đọc tiếp: '+z[1]}}
// chia sẻ
document.querySelectorAll('.share').forEach(function(b){b.onclick=function(){var d={title:document.title,url:location.href.split(/[?#]/)[0]};
 if(navigator.share)navigator.share(d).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(d.url).then(function(){b.textContent='Đã sao chép đường dẫn'},function(){b.textContent=d.url});else b.textContent=d.url}});
// phóng to hình
document.querySelectorAll('figure img').forEach(function(m){m.onclick=function(){var d=document.createElement('dialog');d.id='zoom';var b=document.createElement('button'),n=new Image();b.textContent='Đóng';n.src=m.currentSrc||m.src;n.alt=m.alt;b.onclick=function(){d.close()};d.onclose=function(){d.remove()};d.append(n,b);document.body.append(d);d.showModal()}});
// đường dẫn trỏ vào phần đáp án đang gấp
function mo(){var h=location.hash.slice(1),e=h&&document.getElementById(decodeURIComponent(h));if(e&&e.tagName==='DETAILS')e.open=true}addEventListener('hashchange',mo);mo();
// in: mở hết đáp án
addEventListener('beforeprint',function(){document.querySelectorAll('details.ans').forEach(function(d){d.open=true})});
// tìm kiếm
var dlg=$('#find'),q=$('#q'),res=$('#res'),st=$('#fs'),db=null,tm;
function fold(s){return s.toLowerCase().normalize('NFC').replace(/[^\x00-\x7f]/g,function(c){return c==='đ'?'d':(c.normalize('NFD').replace(/[\u0300-\u036f]/g,'')||c)})}
$('#bFind').onclick=function(){dlg.showModal();q.focus();if(!db){st.textContent='Đang tải…';fetch('tim.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){j.s.forEach(function(x){x[4]=(x[2]+' '+x[3]).normalize('NFC');x[5]=x[4].toLowerCase();x[6]=fold(x[4]);if(x[6].length!==x[4].length)x[6]=null});db=j;run()}).catch(function(){st.textContent='Chưa tải được dữ liệu tìm kiếm. Kiểm tra kết nối mạng rồi mở lại.'})}};
$('#fClose').onclick=function(){dlg.close()};
q.oninput=function(){clearTimeout(tm);tm=setTimeout(run,180)};dlg.querySelector('form').onsubmit=function(e){e.preventDefault();run()};
function run(){if(!db)return;var v=q.value.trim().normalize('NFC').toLowerCase().replace(/\s+/g,' ');res.textContent='';if(v.length<2){st.textContent='Gõ từ hai chữ cái trở lên.';return}
 var dau=fold(v)!==v,w=dau?v:fold(v),n=0,f=document.createDocumentFragment();
 db.s.forEach(function(x){var h=dau?x[5]:(x[6]||x[5]),k=h.indexOf(w);if(k<0)return;n++;if(n>80)return;
  var li=document.createElement('li'),a=document.createElement('a'),b=document.createElement('b'),p=db.p[x[0]],s=Math.max(0,k-60);a.href=p[0]+'.html'+(x[1]?'#'+x[1]:'');b.textContent=p[1]+(x[2]?', '+x[2]:'');
  var m=document.createElement('mark');m.textContent=x[4].substr(k,w.length);a.append(b,(s?'… ':'')+x[4].slice(s,k),m,x[4].substr(k+w.length,100)+' …');a.onclick=function(){dlg.close()};li.append(a);f.append(li)});
 res.append(f);st.textContent=n?(n>80?'Có '+n+' mục khớp, hiện 80 mục đầu.':'Có '+n+' mục khớp.'):'Không tìm thấy. Thử gõ ngắn hơn hoặc bỏ dấu.'}
// lưu cả sách để đọc khi không có mạng
var sw='serviceWorker' in navigator&&location.protocol!=='file:',bO=$('#off');
if(sw)navigator.serviceWorker.register('sw.js').catch(function(){});
if(bO){if(!sw||!window.caches)bO.hidden=true;else{var done=function(){bO.textContent='Đã lưu, đọc được khi không có mạng'};if(S.get('vgv_off')===bO.dataset.v)done();
 bO.onclick=function(){bO.disabled=true;
  Promise.all([fetch('ngoai-tuyen.json').then(function(r){return r.json()}),caches.open('vgv')]).then(function(a){var L=a[0].chung,n=0,loi=0;
   function next(){var u=L.shift();if(!u)return Promise.resolve();return a[1].add(new Request(u,{cache:'reload'})).catch(function(){loi++}).then(function(){n++;bO.textContent='Đang lưu '+Math.round(n*100/(n+L.length))+'%';return next()})}
   return Promise.all([next(),next(),next(),next(),next(),next()]).then(function(){if(loi)throw 0;S.set('vgv_off',bO.dataset.v);done()})}).catch(function(){bO.textContent='Chưa lưu xong, bấm để thử lại'}).then(function(){bO.disabled=false})}}}
})();
