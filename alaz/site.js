(function(){
var $=function(s,k){return(k||document).querySelector(s)},$$=function(s,k){return[].slice.call((k||document).querySelectorAll(s))};
// tek ses: yeni ses eskisini susturur
var A=new Audio(),su=null;A.preload='none';
function sus(){A.pause();if(su){su.classList.remove('on');su=null;}}
function cal(b,yol){if(su===b){sus();return;}sus();var v=$('video');v&&v.pause();A.src=yol;su=b;b.classList.add('on');var p=A.play();p&&p.catch(function(){if(su===b)sus();});}
A.onended=sus;
document.addEventListener('click',function(e){var b=e.target.closest('[data-ses]');if(b)cal(b,b.dataset.ses);});
var vd=$('video');vd&&vd.addEventListener('play',sus);
// masal kitabı
var S=JSON.parse($('#sayfalar').textContent),n=0,kt=$('.kitap');
function sayfa(i,ses){n=i;var s=S[i];$('img',kt).src='g/'+s[0]+'.webp';$('img',kt).alt=s[2];$('.sz',kt).textContent=s[1];var c=$('.cal',kt);sus();c.dataset.ses='ses/'+s[0]+'.mp3';$('.gr',kt).disabled=i===0;$('.il',kt).disabled=i===S.length-1;$('.no',kt).textContent=(i+1)+' / '+S.length;if(ses)cal(c,c.dataset.ses);}
$('.gr',kt).onclick=function(){sayfa(n-1,su);};$('.il',kt).onclick=function(){sayfa(n+1,su);};
// ninni dizeği
var N=$$('.nota'),B=$$('.blg'),yan={},bit=$('#ninni');
function yak(i){if(!yan[i]){yan[i]=1;N[i].classList.add('yan');var k=Object.keys(yan).length;$('#kac').textContent=k<7?7-k+' nota kaldı. Bölgeleri gez, ninniyi tamamla.':'Yedi nota da yandı. Ninni tamamlandı.';bit.hidden=k<7;}}
N.forEach(function(b,i){b.onclick=function(){B[i].scrollIntoView();yak(i);cal(b,b.dataset.muz);};});
if('IntersectionObserver'in window){
 var g=new IntersectionObserver(function(l){l.forEach(function(e){var i=B.indexOf(e.target);N[i].classList.toggle('su',e.isIntersecting);if(e.isIntersecting)yak(i);});},{rootMargin:'-49% 0px -49% 0px'});B.forEach(function(b){g.observe(b);});
 var L=$$('.ust nav a'),h=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting)L.forEach(function(a){var o=a.hash==='#'+e.target.id;if(o!==a.classList.contains('on')){a.classList.toggle('on',o);if(o){var u=a.parentNode;u.scrollLeft=a.offsetLeft-u.offsetLeft-30;}}});});},{rootMargin:'-40% 0px -58% 0px'});$$('main>section').forEach(function(q){h.observe(q);});
}
// galeriler
$$('.gal').forEach(function(k){var d=$$('.kc button',k),im=$('.by img',k);d.forEach(function(b){b.onclick=function(){d.forEach(function(x){x.setAttribute('aria-pressed',x===b);});im.src=b.dataset.g;im.alt=b.dataset.ad+', oyundan görüntü';$('.ac h3',k).textContent=b.dataset.ad;$('.ac p',k).textContent=b.dataset.p;};});});
// ekrandaki düğmeler
var D=$$('.ekr button');D.forEach(function(b){b.onclick=function(){D.forEach(function(x){x.setAttribute('aria-pressed',x===b);});$('.acik h3').textContent=b.dataset.ad;$('.acik p').textContent=b.dataset.p;};});
// paylaş ve iPhone
var pb=$('#yolla');if(pb)pb.onclick=function(){var u='https://karanzade.github.io/alaz/',t='Alaz: Kayıp Ninni. Türkçe seslendirmeli, 3D açık dünya masal oyunu.';if(navigator.share)navigator.share({title:'Alaz: Kayıp Ninni',text:t,url:u}).catch(function(){});else open('https://wa.me/?text='+encodeURIComponent(t+' '+u));};
if(/iPhone|iPad|iPod/.test(navigator.userAgent))$('#ios').hidden=false;
})();
