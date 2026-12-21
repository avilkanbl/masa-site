// ISDAMBUL Instagram post çizimleri (canvas). Kullanım: window.__P.make(n) -> File (1080x1350 JPEG)
window.__P = (function(){
const W=1080,H=1350,RED='#c4122f',DARK='#140709',GOLD='#f2d48f',CREAM='#fff6ea';
const H1='Impact, "Arial Narrow Bold", sans-serif', B='"Segoe UI", Arial, sans-serif';
const up=s=>s.toLocaleUpperCase('tr');
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function moon(c,x,y,s){c.fillStyle=DARK;rr(c,x,y,s,s,s*.26);c.fill();c.fillStyle=GOLD;c.beginPath();c.arc(x+s*.47,y+s*.5,s*.3,0,7);c.fill();c.fillStyle=DARK;c.beginPath();c.arc(x+s*.6,y+s*.42,s*.27,0,7);c.fill();c.fillStyle=GOLD;c.beginPath();c.arc(x+s*.7,y+s*.33,s*.05,0,7);c.fill();}
function logo(c){moon(c,80,80,70);c.fillStyle=CREAM;c.font='44px '+H1;c.letterSpacing='4px';c.textBaseline='middle';c.fillText('ISDAMBUL',168,117);c.letterSpacing='0px';c.textBaseline='alphabetic';}
function foot(c){c.fillStyle=CREAM;c.font='800 34px '+B;c.fillText('isdambul.com.tr',80,1290);const t='Link profilde';c.font='800 32px '+B;const w=c.measureText(t).width+52;c.fillStyle=DARK;rr(c,1000-w,1240,w,70,35);c.fill();c.fillStyle=GOLD;c.fillText(t,1000-w+26,1287);}
function frame(c){c.fillStyle=GOLD;c.fillRect(0,0,W,18);c.fillRect(0,H-18,W,18);c.fillRect(0,0,18,H);c.fillRect(W-18,0,18,H);}
function wrap(c,t,x,y,mw,lh){const ws=t.split(' ');let l='';for(const w of ws){const tt=l?l+' '+w:w;if(c.measureText(tt).width>mw&&l){c.fillText(l,x,y);y+=lh;l=w}else l=tt}if(l)c.fillText(l,x,y);return y;}
function canvas(bg){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,W,H);return [cv,c];}
function hl(c,text,x,y,size,bg,fg){c.font=size+'px '+H1;const w=c.measureText(text).width;c.fillStyle=bg;c.fillRect(x-14,y-size*.86,w+28,size*1.02);c.fillStyle=fg;c.fillText(text,x,y);}
function pill(c,t,x,y,fill,fg,border){c.font='800 34px '+B;const w=c.measureText(t).width+60;if(fill){c.fillStyle=fill;rr(c,x,y,w,72,36);c.fill();}if(border){c.strokeStyle=border;c.lineWidth=4;rr(c,x+2,y+2,w-4,68,34);c.stroke();}c.fillStyle=fg;c.fillText(t,x+30,y+48);return w;}
const posts={
5(){const [cv,c]=canvas(DARK);logo(c);
 // dekor: köşede büyük altın halka
 c.strokeStyle='rgba(242,212,143,.18)';c.lineWidth=40;c.beginPath();c.arc(960,300,260,0,7);c.stroke();
 pill(c,'KADINLARA ÖZEL',80,330,RED,CREAM);
 c.fillStyle=CREAM;c.font='170px '+H1;c.fillText(up('Katılım'),80,600);c.fillStyle=GOLD;c.fillText(up('hep ücretsiz.'),80,770);
 c.fillStyle=CREAM;c.font='700 42px '+B;wrap(c,'Fotoğrafı onaylı üyeler, şikâyet ve engelleme. Kızlar gecesine bir kişi mi eksik? Oda kur, ekibini tamamla.',80,900,900,58);
 foot(c);return cv;},
6(){const [cv,c]=canvas(RED);frame(c);logo(c);
 // harita pinleri
 [[760,330],[900,450],[690,520],[850,610]].forEach(([x,y],i)=>{c.fillStyle=i==1?GOLD:DARK;c.beginPath();c.arc(x,y,34,Math.PI,0);c.lineTo(x,y+70);c.closePath();c.fill();c.fillStyle=i==1?DARK:GOLD;c.beginPath();c.arc(x,y,13,0,7);c.fill();});
 c.fillStyle=CREAM;c.font='200px '+H1;c.fillText(up('Kim'),80,560);hl(c,up('nerede?'),94,780,200,DARK,GOLD);
 c.fillStyle=CREAM;c.font='700 44px '+B;wrap(c,'Bu gece hangi mekânda kimler var, haritada gör. Hareketli yeri seç, ekibine katıl.',80,910,900,60);
 let x=80;['Kulüp','Bar','Pub','Meyhane'].forEach(t=>{x+=pill(c,t,x,1080,null,CREAM,CREAM)+18;});
 foot(c);return cv;},
7(){const [cv,c]=canvas(DARK);logo(c);
 c.fillStyle=GOLD;c.font='300px '+H1;c.fillText('140+',80,560);
 c.fillStyle=CREAM;c.font='120px '+H1;c.fillText(up('mekân · 8 şehir'),80,710);
 const cs=['İstanbul','Ankara','İzmir','Bursa','Antalya','Bodrum-Marmaris','Eskişehir','İzmit'];let x=80,y=800;
 cs.forEach(t=>{c.font='800 34px '+B;const w=c.measureText(t).width+60;if(x+w>1000){x=80;y+=92;}pill(c,t,x,y,null,CREAM,'rgba(255,246,234,.6)');x+=w+16;});
 foot(c);return cv;}
};
return {make:(n)=>new Promise(r=>posts[n]().toBlob(b=>r(new File([b],'isdambul-'+n+'.jpg',{type:'image/jpeg'})),'image/jpeg',.93)),preview:(n)=>posts[n]().toDataURL('image/jpeg',.6)};
})();
'cizim hazir';
