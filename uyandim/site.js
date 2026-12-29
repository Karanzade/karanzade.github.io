'use strict';(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],iki=n=>String(n).padStart(2,'0'),bir=a=>a[Math.random()*a.length|0];
const sade=s=>[...s].map(c=>{const i='çğıöşüÇĞİÖŞÜâ'.indexOf(c);return i<0?c:'cgiosuCGIOSUa'[i];}).join(''),kucuk=s=>sade(s.trim().toLocaleLowerCase('tr'));
const saat=()=>{const t=new Date;$('#saat').textContent=iki(t.getHours())+':'+iki(t.getMinutes());};saat();setInterval(saat,5000);
/* ses: tek çalar, yeni dokunuş eskisini keser */
const ca=new Audio;let no=0;function cal(l,bas,bit){const n=++no;let i=0;const sonra=()=>{if(n!==no)return;if(i>=l.length){bit&&bit();return;}bas&&bas(i);ca.src='s/'+l[i++]+'.mp3';ca.play().catch(e=>{if(n===no&&e.name!=='AbortError')bit&&bit();});};ca.onended=sonra;ca.onerror=()=>{if(n===no)bit&&bit();};sonra();}
const nota=['n0','n2','n4','n5','n7'].map(x=>{const a=new Audio('s/'+x+'.mp3');a.preload='auto';a.volume=.7;return a;});
/* bulutlar */
const bl=$$('#gok .bl'),g=$('#gok');let uy=0;bl.forEach(b=>b.onclick=()=>{if(b.classList.contains('uy'))return;b.classList.add('uy');b.tabIndex=-1;const a=nota[uy];a.currentTime=0;a.play().catch(()=>{});uy++;g.style.setProperty('--p',uy/bl.length);const k=bl.length-uy;$('#ha').textContent=k?`${k} uykucu kaldı.`:'Güneşi sen kaldırdın.';if(!k){g.classList.add('bt');$('#hb').textContent='Uyandın!';setTimeout(()=>cal(['dost_o1']),1100);}});
/* adınla dinle */
const ad=$('#ad'),H={dede:'Aslanım',anne:'Canım',dost:'Kanka',usta:'Şampiyon'},son={};$('#adl').innerHTML=ADLAR.map(x=>`<option value="${x}">`).join('');
$$('.kr button').forEach(b=>b.onclick=()=>{const k=b.dataset.k,y=ad.value.trim(),bu=[...ADLAR,...HITAP].find(x=>kucuk(x)===kucuk(y)),a=bu||H[k];let c;do c='s'+(1+Math.random()*9|0);while(c===son[k]||!TX[k+'_'+c]);son[k]=c;ad.blur();$$('.kr .cal').forEach(x=>x.classList.remove('cal'));b.classList.add('cal');const not=y&&!bu?` “${y}” henüz yok, onun yerine böyle sesleniyor.`:'';
 cal([k+'_s_'+sade(a),k+'_'+c],i=>$('#dedi').textContent=i?TX[k+'_'+c]:`Günaydın ${a}.${not}`,()=>b.classList.remove('cal'));});
ad.onkeydown=e=>{if(e.key==='Enter')$('.kr button').click();};
/* söv, gece */
let es='';$('#mk').onclick=()=>{let k;do k=bir(['dede','anne','dost','usta'])+'_k'+(1+Math.random()*5|0);while(k===es||!TX[k]);es=k;$('#mk').classList.add('cal');cal([k],()=>$('#sdedi').textContent=TX[k],()=>$('#mk').classList.remove('cal'));};
$('#uyku').onclick=()=>{let k;do k=bir(['dede','anne','dost','usta'])+'_g'+(1+Math.random()*4|0);while(k===es||!TX[k]);es=k;cal([k],()=>$('#gdedi').textContent=TX[k]);};
/* kart */
const GN=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'],AD={dede:'Tonton dede',anne:'Anne sıcaklığı',dost:'Dert ortağı',usta:'Sert usta'},im={},res=u=>im[u]||(im[u]=new Promise((o,h)=>{const i=new Image;i.onload=()=>o(i);i.onerror=h;i.src=u;}));
const oku=()=>{const[s,m]=($('#f_t').value||'07:00').split(':').map(Number),gu=Array(7).fill(0);$$('[name=g]:checked').forEach(x=>gu[x.value]=1);return{s,d:m,g:gu,n:$('#f_n').value.trim(),k:$('#f_k').value.trim(),v:$('[name=v]:checked').value,m:'kutu'};};
const gunSoz=g=>{const j=g.join('');return j==='0000000'?'Bir kez çalacak':j==='1111111'?'Her gün':j==='1111100'?'Hafta içi her gün':j==='0000011'?'Hafta sonu':g.map((x,i)=>x?GN[i]:'').filter(Boolean).join(', ');};
let sira=0;async function ciz(){const n=++sira,a=oku(),c=$('#kv'),x=c.getContext('2d'),tm=a.k+a.n+'Uyandım çalacak sıcaklığı günğüşıöçĞÜŞİÖÇ0123456789:';const[b,v]=await Promise.all([res('g/alarm.webp'),res(`g/${a.v}.webp`),document.fonts.load('700 50px Bas',tm),document.fonts.load('500 50px Bas',tm)]);if(n!==sira)return;
 $('#gz').textContent=a.g.some(Boolean)?gunSoz(a.g):'Seçmezsen bir kez çalar.';x.clearRect(0,0,1080,1350);x.drawImage(b,0,-430,1080,b.height*1080/b.width);const r=x.createRadialGradient(540,350,60,540,350,560);r.addColorStop(0,'rgba(255,226,170,.95)');r.addColorStop(.3,'rgba(255,200,140,.42)');r.addColorStop(1,'rgba(255,200,140,0)');x.fillStyle=r;x.fillRect(0,0,1080,950);x.textAlign='center';
 const yaz=(t,p,y,f,re,w)=>{let z=p;do{x.font=`${f} ${z}px Bas`;z-=2;}while(x.measureText(t).width>(w||900)&&z>24);x.fillStyle=re;x.fillText(t,540,y);};yaz(`${a.k||'Biri'} sana alarm kurdu`,58,150,700,'#2b2f4e');yaz(iki(a.s)+':'+iki(a.d),300,440,700,'#2b2f4e',980);yaz(gunSoz(a.g),46,520,500,'#454a70');
 x.fillStyle='rgba(251,248,250,.95)';x.beginPath();if(x.roundRect)x.roundRect(70,640,940,600,56);else x.rect(70,640,940,600);x.fill();x.drawImage(v,410,660,260,260);let l=[''];x.font='700 54px Bas';for(const w of(a.n||'Uyan bakalım, gün başlıyor.').split(' ')){const q=(l[l.length-1]+' '+w).trim();if(x.measureText(q).width>800&&l[l.length-1])l.push(w);else l[l.length-1]=q;}l=l.slice(0,3);l.forEach((t,i)=>yaz(t,54,l.length>1?995+i*66:1020,700,'#2b2f4e',830));yaz(AD[a.v]+' uyandıracak',36,1190,500,'#676b8c');yaz('Uyandım',44,1312,700,'#fff');}
$('#fr').oninput=()=>{$('#f_u').textContent='';ciz();};ciz();
const link=a=>location.origin+location.pathname.replace(/[^/]*$/,'')+'a/#a='+btoa(unescape(encodeURIComponent(JSON.stringify(a)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const hazir=()=>{const a=oku();if(!$('#f_t').value){$('#f_u').textContent='Önce saati seç.';$('#f_t').focus();return null;}if(!a.k){$('#f_u').textContent='Adını yaz ki kimden geldiğini bilsin.';$('#f_k').focus();return null;}return a;};
$('#fr').onsubmit=async e=>{e.preventDefault();const a=hazir();if(!a)return;const y=`${a.k} sana ${iki(a.s)}:${iki(a.d)} için alarm kurdu. Kabul etmek için dokun:\n${link(a)}`,wa='https://wa.me/?text='+encodeURIComponent(y);
 if(/Android/i.test(navigator.userAgent)&&navigator.canShare){try{await ciz();const b=await new Promise(o=>$('#kv').toBlob(o,'image/jpeg',.88)),f=new File([b],'uyandim-alarm.jpg',{type:'image/jpeg'});if(navigator.canShare({files:[f],text:y})){await navigator.share({files:[f],text:y});return;}}catch(x){if(x.name==='AbortError')return;}}location.href=wa;};
$('#f_l').onclick=async()=>{const a=hazir();if(!a)return;try{await navigator.clipboard.writeText(link(a));$('#f_u').textContent='Kopyalandı. İstediğin yere yapıştır.';}catch(e){prompt('Linki kopyala:',link(a));}};
})();
