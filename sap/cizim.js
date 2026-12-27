/* Ürün çizimleri. Ürünün türü ve modeli adından bulunur; çizimler şematiktir, birebir ürün görüntüsü değildir.
   Cizim.tur(kategori, ad) -> çizim anahtarı ya da ''   Cizim.ciz(anahtar, renk) -> svg içeriği */
const Cizim=(()=>{
const D='#2a2526',N='#1d2233',RD='#c92a16',YL='#ffd23f',G='#8b8f96',O='stroke="#0005" stroke-width="1.5"';
const b=(x,y,w,h,r,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;
const c=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const p=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const l=(d,s,w,o='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const lens=(x,y,r)=>c(x,y,r,'#17171c','stroke="#fff8" stroke-width="1.2"')+c(x-r*.3,y-r*.3,r*.26,'#8fa8d8');
const fl=(x,y)=>c(x,y,3,'#fff8d8','stroke="#0003"');
/* Ekran görüntüsü markaya göre değişir */
let sahne=0;
const SAHNE=[['#1d2233',RD,YL],['#2b1d4a','#ff7a9a','#ffb27a'],['#0f3a4a','#2fa3a0','#bfe8c9'],['#16305c','#4aa3ff','#cfe4f5'],['#3a1f14','#e8702a','#ffe0a3'],['#1c3524','#4f9d5b','#d8e98a'],['#2a2140','#8d6bdc','#f0b3e4']];
const scr=(x,y,w,h,r=4)=>{const[A,B,C]=SAHNE[sahne%7],m=sahne%3,s=Math.min(w,h),t=(k)=>`V${y+h-r} a${r} ${r} 0 0 1 -${r} ${r} H${x+r} a${r} ${r} 0 0 1 -${r} -${r}z`;
 return b(x,y,w,h,r,A)+(m===0?p(`M${x} ${y+h*.75} L${x+w*.38} ${y+h*.4} L${x+w} ${y+h*.8} ${t()}`,B)+p(`M${x} ${y+h*.92} L${x+w*.5} ${y+h*.74} L${x+w} ${y+h*.9} ${t()}`,C)
 :m===1?c(x+w*.68,y+h*.36,s*.17,C)+p(`M${x} ${y+h*.72} Q${x+w*.25} ${y+h*.5} ${x+w*.5} ${y+h*.7} T${x+w} ${y+h*.66} ${t()}`,B)
 :c(x+w*.5,y+h*.62,s*.3,B)+c(x+w*.5,y+h*.62,s*.17,C)+p(`M${x} ${y+h*.7} H${x+w} ${t()}`,B+'cc'))};
const I='#ffffff38';
/* Telefon arkası: kamera düzenleri (gövde 65-135, 6-152) */
const KAM={
 uclu:b(70,12,60,38,11,I,O)+lens(83,23,7.5)+lens(83,40,7.5)+lens(103,31,7.5)+fl(121,22),
 dik2:b(73,13,25,48,12.5,I,O)+lens(85.5,26,8.5)+lens(85.5,47,8.5)+fl(108,22),
 tek:lens(86,27,11)+fl(106,27),
 serit1:b(70,13,60,25,12.5,I,O)+lens(84,25.5,9)+fl(120,25.5),
 sira3:lens(82,24,8)+lens(82,45,8)+lens(82,66,8)+fl(101,24),
 sira5:lens(82,24,8.5)+lens(82,46,8.5)+lens(82,68,8.5)+lens(102,35,6)+lens(102,55,5)+fl(102,20),
 sira2:lens(82,25,8.5)+lens(82,48,8.5)+fl(100,25),
 kare4:b(71,12,48,48,13,I,O)+lens(84,25,8)+lens(106,25,8)+lens(84,47,8)+lens(106,47,8)+fl(95,36),
 kare3:b(71,12,48,48,13,I,O)+lens(84,25,8)+lens(106,25,8)+lens(84,47,8)+fl(106,47),
 kare2:b(71,12,42,42,12,I,O)+lens(83,24,8)+lens(101,42,8)+fl(101,24),
 daire4:c(100,40,29,'#0004',O)+lens(89,29,8)+lens(111,29,8)+lens(89,51,8)+lens(111,51,8),
 daire3:c(100,40,28,I,O)+lens(100,25,7.5)+lens(87,48,7.5)+lens(113,48,7.5)+fl(100,42),
 daire1:c(92,36,23,'#0004',O)+lens(92,36,14)+fl(122,24),
 serit3:b(65,18,70,27,0,'#0003')+lens(80,31.5,9)+lens(100,31.5,9)+lens(119,31.5,6.5),
 dik3:b(72,12,34,60,15,I,O)+lens(84,26,8)+lens(94,42,8)+lens(84,58,8),
 ucgen:p('M70 26a14 14 0 0 1 14-14h32a10 10 0 0 1 9 15L104 58a14 14 0 0 1-24 0l-8-22a14 14 0 0 1-2-10z',I,O)+lens(86,27,8.5)+lens(109,27,7)+lens(92,48,8),
 dik4:b(72,12,46,60,14,I,O)+lens(85,27,8.5)+lens(85,49,8.5)+lens(105,27,6)+lens(105,49,6)+fl(95,65)};
const tel=(col,k)=>b(65,6,70,146,14,col,O)+p('M113 6h8a14 14 0 0 1 14 14v118a14 14 0 0 1-14 14h-8z','#0002')+KAM[k];
const kapak=(col,k)=>b(60,2,80,154,18,col,O)+b(66,8,68,142,13,'none','stroke="#fff6" stroke-width="2"')+KAM[k]+c(100,100,20,'none','stroke="#fff9" stroke-width="3"')+b(98,124,4,14,2,'#fff9');
const film=()=>b(66,8,68,140,13,N,O)+b(78,2,68,140,13,'#cfe4f599','stroke="#7fa3cb" stroke-width="2"')+p('M92 128 134 34v26l-28 68z','#fff8');
const camK=()=>[40,80,120].map((x,i)=>c(x+20,80,24-(i%2)*2,'#cfe4f5','stroke="#7fa3cb" stroke-width="3"')+lens(x+20,80,13)).join('');
const Ç={
 /* katlanan ve tuşlu */
 kitap:x=>b(38,12,60,134,8,N,O)+scr(42,16,54,126,5)+b(102,12,60,134,8,x,O)+[28,48,68].map(y=>lens(117,y,7.5)).join('')+b(97,12,6,134,2,G),
 kapakli:x=>b(65,8,70,68,12,x,O)+b(65,82,70,68,12,x,O)+b(69,75,62,8,2,G)+b(71,14,42,44,9,N)+lens(121,22,6.5)+lens(121,40,6.5)+p('M71 48 88 30l25 20v2a6 6 0 0 1-6 6H77a6 6 0 0 1-6-6z',RD),
 tuslu:x=>b(68,4,64,150,13,x,O)+scr(75,14,50,50)+b(86,71,28,14,6,'#fff6',O)+[0,1,2,3].map(r=>[0,1,2].map(i=>b(76+i*17,92+r*14,13,9,3,'#fff',O)).join('')).join(''),
 /* tablet */
 tablet:x=>b(38,8,80,144,10,x,O)+b(43,13,70,134,6,N)+scr(43,13,70,134,6)+b(126,8,36,144,8,x,O)+lens(144,24,7),
 tabletk:x=>b(40,10,120,88,9,x,O)+scr(46,16,108,76,5)+p('M34 100h132l12 46H22z','#55585f',O)+[0,1,2].map(r=>b(42-r*3,107+r*10,116+r*6,6,2,'#fff7')).join(''),
 ekitap:x=>b(50,8,100,144,10,x,O)+b(59,18,82,112,3,'#f3f0e6',O)+[0,1,2,3,4,5,6,7].map(i=>b(67,28+i*12,i%4===3?40:66,4,2,'#8a857a')).join(''),
 /* bilgisayar */
 laptop:x=>b(38,24,124,88,8,x,O)+scr(44,30,112,76,3)+p('M20 112h160l-6 12a6 6 0 0 1-5 3H31a6 6 0 0 1-5-3z',x,O)+b(84,112,32,5,2,'#0003'),
 oyunlaptop:()=>b(36,18,128,86,6,D,O)+scr(42,24,116,74,2)+p('M24 104h152l10 34H14z','#3a3d45',O)+['#ff4d4d','#ffd23f','#4dd08a','#4aa3ff','#b06bff'].map((k,i)=>b(36+i*26,110,22,7,2,k)+b(34+i*27,121,22,7,2,k)).join(''),
 hepsibir:x=>b(26,12,148,102,8,x,O)+scr(33,19,134,76,3)+p('M82 114h36l5 26H77z',x,O)+b(62,139,76,7,3,x,O),
 minipc:x=>b(38,56,124,56,18,x,O)+c(100,78,11,'#0003')+c(58,98,4,D)+b(70,95,14,6,3,D)+b(90,95,14,6,3,D)+c(146,98,3,'#7be08a'),
 kasa:()=>b(52,6,96,146,8,D,O)+b(60,14,58,130,4,'#3a4260')+[36,80,122].map((y,i)=>c(89,y,17,'none',`stroke="${['#ff5a5a','#4aa3ff','#b06bff'][i]}" stroke-width="5"`)+c(89,y,5,'#fff8')).join('')+c(133,22,5,RD)+b(129,36,8,20,2,G),
 /* saat */
 saatkare:x=>p('M78 48 82 6h36l4 42zM78 112l4 42h36l4-42z',x,O)+b(64,42,72,76,21,x,O)+b(70,48,60,64,16,'#17171c')+c(100,80,21,'none',`stroke="${RD}" stroke-width="6" stroke-dasharray="100 32" stroke-linecap="round"`)+c(100,80,12,'none',`stroke="${YL}" stroke-width="6" stroke-dasharray="52 24" stroke-linecap="round"`)+b(136,66,6,16,3,x,O),
 saatultra:x=>p('M76 46 80 4h40l4 42zM76 114l4 42h40l4-42z',x,O)+b(58,38,84,84,20,'#b8b0a4',O)+b(65,45,70,70,15,'#17171c')+c(100,80,26,'none','stroke="#fff" stroke-width="3" stroke-dasharray="2 5.8"')+l('M100 80V62M100 80l12 8','#fff',4)+c(100,80,4,'#e8702a')+b(142,62,9,26,4,'#e8702a',O),
 saatyuvarlak:x=>p('M80 46 83 4h34l3 42zM80 114l3 42h34l3-42z',x,O)+c(100,80,42,'#4a4d55',O)+c(100,80,35,'#17171c')+c(100,80,29,'none','stroke="#fff9" stroke-width="3" stroke-dasharray="3 12.2"')+l('M100 80V60M100 80l14 8','#fff',4)+c(100,80,4,RD)+b(141,64,7,9,3,G)+b(141,86,7,9,3,G),
 bileklik:x=>p('M80 40 84 4h32l4 36zM80 120l4 36h32l4-36z',x,O)+b(76,34,48,92,18,x,O)+b(82,40,36,80,13,'#17171c')+b(92,54,16,5,2,'#fff')+b(92,66,16,16,4,RD)+b(92,90,16,5,2,YL)+b(92,101,10,5,2,YL),
 saatcocuk:x=>p('M78 46 82 4h36l4 42zM78 114l4 42h36l4-42z',x,O)+b(60,40,80,80,24,x,O)+b(68,48,64,64,16,'#cfeaf7')+c(88,74,5,D)+c(112,74,5,D)+l('M84 90c9 10 23 10 32 0',RD,5)+c(100,54,3.5,D),
 /* kulaklık */
 kafaustu:x=>l('M50 100V82a50 50 0 0 1 100 0v18','#0005',13)+l('M50 100V82a50 50 0 0 1 100 0v18',x,10)+b(38,84,30,56,14,x,O)+b(132,84,30,56,14,x,O)+b(62,90,12,44,6,D)+b(126,90,12,44,6,D),
 oyuncukulak:x=>l('M50 96V74a50 50 0 0 1 100 0v22',D,14)+b(32,76,34,58,12,x,O)+b(134,76,34,58,12,x,O)+c(49,105,9,'#4aa3ff')+c(151,105,9,'#4aa3ff')+l('M50 130c4 18 18 20 36 20',D,5)+b(84,142,24,13,6,D),
 tws:x=>[60,140].map((X,i)=>`<g ${i?'transform="translate(200 0) scale(-1 1)"':''}>`+(i&&'')+b(56,42,15,56,7.5,x,O)+c(62,38,20,x,O)+p('M76 26c12 2 14 20 2 26z',D)+'</g>').join('')+b(56,104,88,48,20,x,O)+l('M58 122h84','#0004',2)+c(100,136,3,'#4dd08a'),
 twsmini:x=>[62,138].map((X,i)=>c(X,42,24,x,O)+c(X+(i?-14:14),52,10,D)+c(X,38,7,'#fff5')).join('')+b(48,82,104,66,30,x,O)+l('M50 104h100','#0004',2)+c(100,124,3.5,'#4dd08a'),
 kanca:x=>['','transform="translate(200 0) scale(-1 1)"'].map(t=>`<g ${t}>`+l('M50 112c-26-40-14-88 16-88 26 0 28 36 14 46','#0005',12)+l('M50 112c-26-40-14-88 16-88 26 0 28 36 14 46',x,9)+b(56,66,36,30,14,x,O)+c(80,84,7,D)+'</g>').join(''),
 klips:x=>['','transform="translate(200 0) scale(-1 1)"'].map(t=>`<g ${t}>`+l('M46 104V62c0-40 40-40 40 0v24','#0005',13)+l('M46 104V62c0-40 40-40 40 0v24',x,10)+c(86,94,15,x,O)+b(34,92,24,38,12,x,O)+'</g>').join(''),
 kablolukulak:x=>l('M62 60c0 60 38 40 38 66v24M138 60c0 60-38 40-38 66','#0005',7)+l('M62 60c0 60 38 40 38 66v24M138 60c0 60-38 40-38 66',x,4.5)+[62,138].map(X=>b(X-5,34,10,34,5,x,O)+c(X,30,17,x,O)+c(X,30,7,D)).join('')+b(95,146,10,12,2,G),
 yastik:x=>[60,140].map(X=>`<ellipse cx="${X}" cy="80" rx="34" ry="46" fill="${x}" ${O}/><ellipse cx="${X}" cy="80" rx="17" ry="28" fill="${D}"/>`).join(''),
 /* ses */
 hopsil:x=>b(24,48,152,68,34,x,O)+b(48,54,104,56,8,'#0003')+[0,1,2,3,4,5,6].map(i=>[0,1,2,3].map(r=>c(58+i*14,64+r*12,3,'#fff5')).join('')).join('')+c(36,82,9,D)+c(164,82,9,D),
 parti:x=>l('M74 14V4h52v10',D,7)+b(58,12,84,142,14,D,O)+[54,112].map((y,i)=>c(100,y,27,'none',`stroke="${i?'#b06bff':'#ff7a3d'}" stroke-width="5"`)+c(100,y,19,'#4a4d55')+c(100,y,7,x)).join(''),
 soundbar:()=>scr(58,14,84,52)+b(10,92,144,22,8,D,O)+[0,1,2,3,4,5,6,7,8,9].map(i=>b(20+i*13,99,8,8,2,'#fff4')).join('')+b(160,76,32,60,6,D,O)+c(176,112,10,G),
 evhop:x=>b(48,24,104,116,46,x,O)+[0,1,2,3,4].map(r=>[0,1,2,3,4].map(i=>c(68+i*16,62+r*15,3.2,'#0004')).join('')).join('')+`<ellipse cx="100" cy="36" rx="32" ry="8" fill="${N}"/>`+c(94,36,3,'#4aa3ff')+c(106,36,3,'#ff7a9a'),
 retrohop:x=>b(24,30,152,104,10,D,O)+b(32,38,136,16,3,'#c9a24b')+[0,1,2].map(i=>c(118+i*18,46,5,D)).join('')+b(32,60,136,66,4,x==='#d3d5da'?'#6b6157':x,O)+[0,1,2,3,4,5].map(i=>l(`M36 ${66+i*11}h128`,'#0003',2)).join(''),
 mikrofon:x=>b(76,8,48,76,24,x==='#d3d5da'?'#55585f':x,O)+[22,34,46,58].map(y=>l(`M82 ${y}h36`,'#fff6',3)).join('')+l('M64 60c0 52 72 52 72 0M100 100v34',D,7)+b(66,134,68,12,6,D),
 yakamik:()=>b(34,86,132,56,16,D,O)+l('M36 104h128','#fff4',2)+[66,134].map(X=>b(X-17,22,34,46,9,'#4a4d55',O)+c(X,40,9,D)+c(X,60,3,'#4dd08a')).join('')+c(100,122,4,'#4dd08a'),
 /* şarj */
 powerbank:x=>b(58,10,84,140,14,x,O)+b(72,24,56,28,6,N)+[0,1,2,3].map(i=>b(78+i*12,31,8,14,2,'#4dd08a')).join('')+p('M104 66 84 100h14l-4 28 24-38h-15z',YL,O)+b(84,8,14,6,2,D)+b(104,8,14,6,2,D),
 manyetikpb:x=>b(52,18,96,124,18,x,O)+c(100,74,30,'none','stroke="#fff" stroke-width="7"')+c(100,74,30,'none','stroke="#0003" stroke-width="1.5"')+b(97,110,6,16,3,'#fff',O)+c(66,130,3,'#4dd08a')+c(76,130,3,'#4dd08a'),
 kablo:x=>l('M34 64c0 90 60 80 66 30s70-60 66 26','#0005',11)+l('M34 64c0 90 60 80 66 30s70-60 66 26',x,8)+b(22,30,24,36,5,x,O)+b(27,14,14,18,3,G,O)+b(154,112,24,30,5,x,O)+b(160,140,12,14,4,G,O),
 agkablo:x=>c(100,84,44,'none',`stroke="#0005" stroke-width="17"`)+c(100,84,44,'none',`stroke="${x}" stroke-width="13"`)+c(100,84,44,'none','stroke="#0004" stroke-width="1.5"')+b(20,106,38,30,4,'#cfe4f5',O)+[0,1,2,3].map(i=>b(25+i*8,108,4,12,1,'#c9a24b')).join('')+b(142,18,38,30,4,'#cfe4f5',O)+[0,1,2,3].map(i=>b(147+i*8,34,4,12,1,'#c9a24b')).join(''),
 hdmi:x=>l('M60 66c0 74 80 74 80 0','#0005',13)+l('M60 66c0 74 80 74 80 0',x==='#d3d5da'?'#55585f':x,10)+[60,140].map(X=>b(X-19,34,38,38,6,D,O)+p(`M${X-15} 12h30v14l-6 8h-18l-6-8z`,'#c9a24b',O)).join(''),
 aracsarj:x=>b(70,8,60,48,14,x,O)+b(80,18,16,9,3,D)+b(104,18,16,9,3,D)+p('M78 56h44l-6 76H84z',D,O)+b(90,130,20,18,6,G,O)+b(74,72,8,24,3,G)+b(118,72,8,24,3,G),
 kablosuzsarj:x=>c(100,92,54,x,O)+c(100,92,36,'none','stroke="#fffb" stroke-width="6"')+p('M106 64 86 96h13l-4 24 22-34h-14z',YL,O)+l('M100 146v12',G,6),
 sarjstand:x=>b(30,136,140,14,7,x,O)+b(44,24,46,92,9,N,O)+scr(48,28,38,84,6)+l('M67 116v22',G,9)+c(132,58,22,x,O)+b(120,44,24,28,7,N)+l('M132 80v58',G,8),
 guc:()=>b(26,38,148,96,12,D,O)+l('M62 38V22h76v16',G,9)+b(40,52,52,34,5,'#4dd08a')+b(40,96,20,16,3,G)+b(68,96,20,16,3,G)+c(120,70,13,G)+c(152,70,13,G)+b(108,98,54,12,4,YL),
 solar:()=>p('M42 22h116l22 104H20z','#24407a',O)+[1,2,3].map(i=>l(`M${42+i*29} 22 ${20+i*40} 126`,'#cfe4f5',2)).join('')+l('M36 50h128M31 76h138M25 102h150','#cfe4f5',2)+l('M50 126l-8 24M150 126l8 24',G,6),
 priz:()=>b(16,56,152,48,12,'#f7f6f3',O)+[44,82,120].map(X=>c(X,80,16,'#e4e3df',O)+c(X-5,80,2.6,D)+c(X+5,80,2.6,D)).join('')+b(144,70,14,20,4,RD)+l('M168 80c22 0 18 40-6 50',D,6),
 adaptor:x=>b(52,42,96,92,20,x,O)+l('M82 42V18M118 42V18',G,8)+b(74,72,52,12,5,D)+b(74,96,52,12,5,D)+c(136,56,3,'#4dd08a'),
 donusturucu:x=>b(24,58,76,48,12,x,O)+l('M100 82h34',D,9)+b(130,64,40,36,6,D,O)+b(168,70,16,24,3,G,O)+c(44,82,5,'#4aa3ff')+b(10,72,16,20,3,G,O),
 /* kılıf */
 film,lensk:camK,
 kitapkapak:x=>b(38,8,60,146,8,x,O)+b(102,8,60,146,8,x,O)+b(97,8,6,146,2,G)+[28,50,72].map(y=>lens(118,y,8)).join('')+b(46,16,44,130,5,'#0002'),
 flipkapak:x=>b(62,4,76,72,14,x,O)+b(62,82,76,72,14,x,O)+b(70,75,60,8,2,G)+lens(82,24,9)+lens(82,48,9)+b(94,14,36,50,8,'#0004'),
 airpodskilif:x=>b(48,34,104,100,40,x,O)+l('M50 66h100','#0005',3)+c(100,82,4,'#fff')+c(154,52,9,'none',`stroke="${G}" stroke-width="5"`)+l('M162 58c14 14 4 26 10 36',G,5),
 tabletkilif:x=>b(24,18,82,124,8,x,O)+[50,78].map(X=>l(`M${X} 18v124`,'#0004',3)).join('')+b(108,18,70,124,8,D,O)+scr(113,24,60,112,4),
 kordon:x=>b(84,2,32,50,10,x,O)+b(84,108,32,50,10,x,O)+b(76,48,48,64,14,'none',`stroke="${G}" stroke-width="7"`)+[14,26,38].map(y=>c(100,y,3,'#0006')).join('')+[122,134,146].map(y=>c(100,y,3,'#0006')).join(''),
 macbookkilif:x=>b(26,30,148,100,12,x,O)+b(34,38,132,84,8,'none','stroke="#fff7" stroke-width="2"')+c(100,80,8,'#fff5'),
 /* oyun */
 kol:x=>p('M62 42h76c22 0 34 30 36 62 1 22-20 24-30 8l-10-16H66l-10 16c-10 16-31 14-30-8 2-32 14-62 36-62z',x,O)+p('M56 58h9v9h9v9h-9v9h-9v-9h-9v-9h9z',D)+c(82,90,10,D)+c(118,90,10,D)+c(140,58,5,RD)+c(150,69,5,YL)+c(130,69,5,'#5468c4')+c(140,80,5,'#3db5b5')+b(84,48,32,20,4,N),
 konsol:()=>p('M64 8c-10 46-10 96 0 142h14V8z','#f7f6f3',O)+b(76,14,16,132,3,D)+p('M104 8c10 46 10 96 0 142H90V8z','#f7f6f3',O)+p('M126 92h36c12 0 18 20 19 40 0 12-12 12-17 4l-4-8h-32l-4 8c-5 8-17 8-17-4 1-20 7-40 19-40z',D,O)+c(134,110,5,G)+c(154,110,5,G),
 elkonsol:()=>b(44,40,112,80,5,D,O)+scr(50,46,100,68,3)+p('M44 40H32a18 18 0 0 0-18 18v44a18 18 0 0 0 18 18h12z','#4a9bd8',O)+p('M156 40h12a18 18 0 0 1 18 18v44a18 18 0 0 1-18 18h-12z','#e85545',O)+c(29,62,7,D)+c(171,94,7,D)+[84,94,104].map(y=>c(29,y,3,D)).join('')+[54,64,74].map(y=>c(171,y,3,D)).join(''),
 direksiyon:()=>c(100,80,60,'none',`stroke="${D}" stroke-width="17"`)+l('M46 74h108M100 84v50',G,13)+c(100,80,20,D)+c(100,80,8,RD)+c(70,74,4,YL)+c(130,74,4,'#4aa3ff'),
 oyunkutu:()=>b(48,10,104,140,6,RD,O)+b(48,10,104,20,6,'#8f1c0d')+b(58,40,84,78,3,N)+p('M58 102 88 62l54 44v12H58z',YL)+c(122,58,8,'#fff')+b(58,126,52,7,3,'#fffb')+b(58,137,34,5,2,'#fff8'),
 araba:x=>p('M28 92c4-22 22-20 34-22 12-22 26-26 46-26 24 0 34 14 42 28 16 2 24 8 24 24v10H26z',RD,O)+p('M76 68c8-12 16-14 28-14v16zM112 54c14 0 20 6 26 16h-26z','#cfe4f5')+[58,142].map(X=>c(X,108,20,D)+c(X,108,8,G)).join('')+l('M150 46V14',G,4),
 /* donanım */
 mouse:x=>`<rect x="62" y="14" width="76" height="130" rx="38" fill="${x}" ${O}/>`+l('M100 16v50M64 66h72','#0004',2.5)+b(95,30,10,24,5,D),
 klavye:x=>b(12,48,176,72,9,x==='#d3d5da'?'#55585f':x,O)+[0,1,2].map(r=>[0,1,2,3,4,5,6,7,8,9].map(i=>b(20+i*16.2,56+r*15,13,11,2,'#fffb')).join('')).join('')+b(20,101,29,11,2,'#fffb')+b(53,101,78,11,2,'#fffb')+b(135,101,45,11,2,'#fffb'),
 klavyeset:x=>b(8,56,132,56,8,x==='#d3d5da'?'#55585f':x,O)+[0,1,2].map(r=>[0,1,2,3,4,5,6].map(i=>b(15+i*17.2,63+r*15,14,11,2,'#fffb')).join('')).join('')+`<rect x="150" y="50" width="42" height="68" rx="21" fill="${x}" ${O}/>`+b(168,60,6,14,3,D),
 pad:x=>b(18,38,164,92,8,x==='#d3d5da'?'#3a4260':x,O)+b(24,44,152,80,5,'none','stroke="#4aa3ff" stroke-width="2.5"')+`<rect x="118" y="58" width="32" height="52" rx="16" fill="${G}" ${O}/>`+b(132,66,4,11,2,D),
 router:()=>[46,82,118,154].map(X=>l(`M${X} 88V22`,D,8)).join('')+b(24,82,152,46,10,'#3a3d45',O)+[0,1,2,3,4].map(i=>c(48+i*14,105,3.5,'#4dd08a')).join('')+b(132,98,30,13,3,G),
 mesh:()=>[[60,54],[140,54],[100,96]].map(([X,y])=>b(X-29,y-32,58,62,17,'#f7f6f3',O)+`<ellipse cx="${X}" cy="${y-20}" rx="19" ry="5" fill="#d9dadd"/>`+c(X,y+14,3,'#4aa3ff')).join(''),
 usbhub:x=>b(28,60,118,44,9,x,O)+[0,1,2,3].map(i=>b(38+i*26,74,18,15,3,D)).join('')+l('M146 82h20',D,8)+b(164,70,22,24,4,G,O),
 bellek:x=>b(70,48,60,100,10,x==='#d3d5da'?'#55585f':x,O)+b(78,14,44,36,3,G,O)+b(86,24,10,9,1,D)+b(104,24,10,9,1,D)+c(100,132,5,'#fff8'),
 hafizakart:()=>p('M58 14h62l22 24v104a8 8 0 0 1-8 8H66a8 8 0 0 1-8-8z',N,O)+[0,1,2,3,4].map(i=>b(68+i*11,22,7,20,1,'#c9a24b')).join('')+b(68,64,64,34,4,RD)+b(68,108,44,8,3,'#fff9'),
 disk:x=>b(46,14,108,132,12,x==='#d3d5da'?D:x,O)+b(58,26,84,60,6,'#fff2')+c(66,130,4,'#4aa3ff')+b(94,142,24,8,2,G),
 /* süpürge */
 robot:x=>c(100,82,66,x,O)+c(100,82,54,'none','stroke="#0002" stroke-width="2"')+c(100,60,17,D)+c(100,60,8,G)+b(92,98,16,7,3.5,'#4aa3ff')+p('M44 112a66 66 0 0 0 112 0z','#0002'),
 robotist:x=>b(48,4,104,96,14,x,O)+b(58,14,84,34,6,'#0002')+c(100,31,4,'#4aa3ff')+`<ellipse cx="100" cy="122" rx="66" ry="25" fill="${x}" ${O}/><ellipse cx="100" cy="114" rx="66" ry="22" fill="${x}" ${O}/><ellipse cx="100" cy="110" rx="17" ry="7" fill="${D}"/>`,
 dik:x=>l('M100 34v90',G,9)+b(84,8,32,52,12,x,O)+l('M116 18c26 0 26 34 2 34',x,9)+c(100,32,9,D)+b(58,122,84,24,10,x,O)+b(62,140,76,8,3,RD),
 islak:x=>l('M100 6v62',G,9)+l('M88 6h24',D,10)+b(78,56,44,68,14,x,O)+b(86,68,28,34,7,'#8fc7ea')+b(58,120,84,30,12,x,O)+b(62,140,76,9,4,'#4aa3ff'),
 torbali:x=>l('M98 72C84 10 34 22 34 74v48',D,9)+b(14,120,46,14,5,RD)+p('M76 104c0-46 96-50 104 6v22H76z',x,O)+c(96,132,16,D)+c(160,132,16,D)+c(128,94,15,'#0003'),
 camrobot:x=>b(20,8,160,144,4,'#cfe4f5','stroke="#7fa3cb" stroke-width="4"')+l('M36 60 70 22M36 86l22-24','#fff',6)+b(74,56,78,72,14,x,O)+c(100,92,15,D)+c(127,92,15,D)+l('M112 56V12',G,4),
 buhar:x=>b(44,54,86,82,20,x,O)+c(64,136,12,D)+c(114,136,12,D)+l('M126 70c30-10 22-46 44-46',D,8)+l('M172 28c10 6 2 14 10 20M182 14c8 6 4 14 12 18','#8fc7ea',5)+b(62,70,44,20,6,'#8fc7ea'),
 cozelti:x=>b(64,52,72,98,14,'#8fc7ea',O)+b(84,18,32,36,5,x,O)+b(74,80,52,40,5,'#fff')+c(92,96,6,'#4aa3ff')+c(108,104,8,'#4aa3ff'),
 /* kişisel */
 kurutma:x=>p('M96 88h26l10 58a6 6 0 0 1-6 7h-14a6 6 0 0 1-6-5z',x,O)+p('M52 34h78a32 32 0 0 1 0 64H52z',x,O)+b(38,38,16,56,4,D)+c(130,66,15,'#0003')+c(130,66,6,D),
 duzlestirici:x=>p('M30 40 158 72c10 3 10 10 0 12L30 62z',x,O)+p('M30 122 158 90c10-3 10-10 0-12L30 100z',x,O)+p('M34 60l66 14v8L34 70zM34 102l66-14v-8L34 92z','#e8b98c')+c(160,81,8,D),
 airstyler:x=>b(82,72,36,82,16,x,O)+b(80,8,40,70,18,'#e8b98c',O)+[0,1,2].map(i=>l(`M84 ${24+i*16}l32 10`,'#0004',4)).join('')+c(100,100,6,D)+c(100,120,4,G),
 diyfirca:x=>b(88,54,24,98,12,x,O)+b(94,24,12,34,5,'#f7f6f3',O)+b(90,8,20,22,6,'#f7f6f3',O)+[0,1,2,3].map(i=>b(76,10+i*5,14,3.5,1,'#4aa3ff')).join('')+c(100,80,6,'#4dd08a'),
 agizdusu:x=>b(76,56,48,96,14,x,O)+b(84,98,32,46,8,'#8fc7ea')+l('M100 56V30L84 16','#d9dadd',9)+l('M78 12 62 6M76 20l-16 2','#8fc7ea',5)+c(100,76,7,'#4aa3ff'),
 tiras:x=>b(80,56,40,96,17,x,O)+p('M66 20h68l-8 40H74z',D,O)+[82,100,118].map(X=>c(X,34,10,G,O)+c(X,34,4,D)).join('')+c(100,90,7,'#4aa3ff'),
 trimmer:x=>b(80,44,40,108,14,x,O)+b(76,24,48,24,4,G,O)+[0,1,2,3,4,5,6,7].map(i=>b(78+i*5.8,10,3.4,16,1,D)).join('')+b(94,70,12,28,6,D),
 ipl:x=>p('M54 20h70c22 0 28 16 28 34v18c0 12-8 18-20 18h-8l8 52a8 8 0 0 1-8 8h-26a8 8 0 0 1-8-8L74 90H54z',x,O)+b(38,24,18,62,4,'#ffe58a',O)+l('M28 30 14 24M26 55H10M28 80l-14 6',YL,6)+c(118,54,10,'#0003'),
 epilator:x=>b(76,48,48,104,20,x,O)+b(70,16,60,38,12,'#f7f6f3',O)+[0,1,2,3,4,5].map(i=>b(77+i*8.4,22,4,24,2,G)).join('')+c(100,84,8,'#fff8'),
 masaj:x=>b(52,16,96,42,16,x,O)+c(40,37,16,D)+b(100,54,30,92,13,x,O)+c(134,37,7,'#4aa3ff'),
 tarti:x=>b(28,28,144,110,18,x,O)+b(72,42,56,24,6,N)+[0,1,2].map(i=>b(80+i*15,48,10,12,2,'#7be08a')).join('')+[62,138].map(X=>`<ellipse cx="${X}" cy="102" rx="14" ry="22" fill="#0002"/>`).join(''),
 /* mutfak */
 espresso:x=>b(40,14,120,126,10,x==='#d3d5da'?'#4a4d55':x,O)+b(52,24,96,24,4,N)+c(66,36,5,RD)+c(82,36,5,YL)+b(82,56,36,14,4,D)+l('M92 70v10M108 70v10','#6b3a1e',4)+p('M80 90h40v14a14 14 0 0 1-14 14H94a14 14 0 0 1-14-14z','#fff',O)+b(48,122,104,10,3,D),
 cezve:x=>b(38,122,124,24,8,D,O)+p('M56 58h72l-8 34 12 30H52l12-30z',x==='#d3d5da'?'#b8743a':x,O)+l('M126 70l46-22',D,10)+l('M80 44c-8-10 8-14 0-26M102 44c-8-10 8-14 0-26','#a08f8a',5)+c(146,134,4,RD),
 caymak:x=>b(50,136,100,12,5,D)+p('M54 76h88v44a14 14 0 0 1-14 14H68a14 14 0 0 1-14-14z',x,O)+p('M66 34h64v40H66z','#b8412a',O)+l('M142 86c26-4 24 34 0 32M130 42c20-2 18 24 0 24',D,7)+b(84,22,28,12,5,D)+l('M54 90 34 78',x,10),
 kettle:x=>b(48,136,100,12,5,D)+p('M64 34h66l12 100H54z',x,O)+l('M134 44c36 0 34 66 6 70',D,10)+p('M64 40 44 50l16 18z',x,O)+b(84,20,28,14,6,D)+b(92,60,12,50,5,'#8fc7ea'),
 blender:x=>p('M62 12h76l-10 84H72z','#cfe4f5cc',O)+l('M80 40h40M84 62h32','#7fa3cb',3)+p('M76 94h48l16 54H60z',x==='#d3d5da'?'#4a4d55':x,O)+c(100,124,10,RD)+b(74,4,52,10,4,D),
 elblender:x=>b(84,6,32,74,13,x==='#d3d5da'?'#4a4d55':x,O)+c(100,28,6,RD)+b(93,78,14,44,3,G,O)+p('M80 146c0-28 40-28 40 0z',G,O)+p('M132 74h44l-6 72h-32z','#cfe4f5cc',O),
 mikser:x=>b(38,38,108,44,20,x,O)+l('M54 38c0-28 76-28 76 0',x,11)+[120,136].map(X=>l(`M${X} 82v22`,G,4)+`<ellipse cx="${X}" cy="124" rx="9" ry="22" fill="none" stroke="${G}" stroke-width="3.5"/>`).join(''),
 mutfakrobot:x=>p('M36 136h128v12H36zM116 24h38v114h-38z',x,O)+b(36,14,120,42,20,x,O)+p('M42 82h66v26a28 28 0 0 1-28 28H70a28 28 0 0 1-28-28z',G,O)+l('M74 56v44',D,5),
 tost:x=>b(26,86,148,38,10,x==='#d3d5da'?'#4a4d55':x,O)+b(26,42,148,36,14,x==='#d3d5da'?'#4a4d55':x,O)+[0,1,2,3,4,5,6].map(i=>b(38+i*18,76,10,12,2,'#c98a4b')).join('')+l('M72 42V24h56v18',G,8)+c(154,105,5,RD),
 airfryer:x=>p('M52 24h96a14 14 0 0 1 14 14v96a14 14 0 0 1-14 14H52a14 14 0 0 1-14-14V38a14 14 0 0 1 14-14z',x==='#d3d5da'?'#3a3d45':x,O)+b(66,34,68,24,6,N)+b(76,42,20,8,2,'#4dd08a')+l('M40 72h120','#fff5',2.5)+b(86,82,28,48,9,G,O),
 dondurma:()=>p('M70 78h60l-30 74z','#d99a52',O)+c(80,62,22,'#f5cdd6',O)+c(120,62,22,'#fff1c4',O)+c(100,38,24,'#b5dccb',O)+c(100,12,7,RD),
 kahvecek:()=>p('M56 26h88l8 122H48z','#6b3a1e',O)+b(56,14,88,16,3,'#4a2712')+`<ellipse cx="100" cy="88" rx="22" ry="30" fill="#c98a4b" ${O}/>`+l('M108 62c-20 16 4 34-14 52','#4a2712',5),
 sutkop:x=>b(68,28,64,120,14,x,O)+b(74,16,52,14,6,D)+c(100,112,8,'#4aa3ff')+l('M84 60c8-10 24 10 32 0','#fff',6),
 kup:x=>b(72,30,56,118,12,x,O)+b(66,16,68,18,7,D)+b(72,72,56,30,0,'#0002'),
 supompa:x=>b(58,64,84,88,16,'#8fc7eacc',O)+b(82,46,36,22,4,'#8fc7ea')+b(78,12,44,38,10,x,O)+l('M122 22h22v14',G,8)+c(100,30,7,'#4aa3ff')+l('M144 46v8','#4aa3ff',6),
 mtarti:x=>b(30,70,140,64,14,x,O)+`<ellipse cx="100" cy="66" rx="62" ry="16" fill="${G}" ${O}/>`+b(74,96,52,24,5,N)+[0,1,2].map(i=>b(82+i*14,102,9,12,2,'#7be08a')).join(''),
 buz:()=>[[62,92],[124,96],[92,46]].map(([X,y])=>`<g transform="rotate(${X/6-14} ${X} ${y})">`+b(X-28,y-28,56,56,10,'#cfe9f7','stroke="#7fa3cb" stroke-width="3"')+l(`M${X-14} ${y+4}V${y-14}h14`,'#fff',6)+'</g>').join(''),
 /* beyaz eşya */
 buzdolabi:x=>b(54,4,92,150,8,x==='#d3d5da'?'#e4e6ea':x,O)+l('M54 58h92','#0005',2.5)+b(62,24,6,26,3,G)+b(62,68,6,42,3,G)+b(104,18,28,18,3,'#fff8'),
 buzdolabicift:()=>b(38,4,124,150,8,'#c9ccd2',O)+l('M100 4v150','#0006',2.5)+b(91,44,5,60,2.5,D)+b(104,44,5,60,2.5,D)+b(54,36,26,38,4,N)+b(61,58,12,12,2,'#8fc7ea'),
 camasir:()=>b(48,8,104,144,10,'#f7f6f3',O)+b(48,8,104,30,10,'#e4e3df',O)+c(68,23,6,D)+b(108,17,32,12,3,N)+c(100,94,38,G,O)+c(100,94,28,N)+p('M74 100c14-10 34 10 52-2a28 28 0 0 1-52 2z','#9db4cf'),
 kurutmamak:()=>b(48,8,104,144,10,'#f7f6f3',O)+b(48,8,104,30,10,'#e4e3df',O)+b(60,17,32,12,3,N)+c(134,23,6,D)+c(100,94,38,D,O)+c(100,94,28,'#4a4d55')+l('M86 108c-8-10 8-14 0-28M100 108c-8-10 8-14 0-28M114 108c-8-10 8-14 0-28','#ffb27a',5),
 bulasik:()=>b(44,8,112,144,8,'#e4e6ea',O)+b(44,8,112,24,8,D)+c(58,20,4,'#4dd08a')+b(122,14,24,12,2,'#8fc7ea')+[70,100,130].map(X=>`<ellipse cx="${X}" cy="82" rx="11" ry="27" fill="#fff" stroke="#7fa3cb" stroke-width="3"/>`).join('')+l('M54 114h92',G,5)+b(74,130,52,7,3,G),
 firin:()=>b(34,16,132,130,8,'#3a3d45',O)+[56,78,122,144].map(X=>c(X,34,7,G)).join('')+b(90,27,20,14,2,'#7be08a')+b(46,62,108,70,6,N)+l('M54 98h92','#ffb27a',4)+b(50,50,100,6,3,G),
 mikrodalga:x=>b(16,34,168,94,8,x==='#d3d5da'?'#3a3d45':x,O)+b(26,44,106,74,5,N)+`<ellipse cx="79" cy="102" rx="34" ry="7" fill="${G}"/>`+b(144,46,30,14,2,'#7be08a')+c(159,78,8,G)+c(159,102,8,G)+l('M138 50v62',G,4),
 ocak:()=>p('M20 34h160v92H20z',N,O)+[[62,62,18],[62,102,13],[134,60,13],[134,100,18]].map(([X,y,r])=>c(X,y,r,'none',`stroke="${RD}" stroke-width="4"`)+c(X,y,r*.5,'none','stroke="#fff6" stroke-width="2"')).join('')+b(88,114,22,6,2,G),
 davlumbaz:()=>b(82,8,36,74,3,'#c9ccd2',O)+p('M66 80h68l38 38H28z','#c9ccd2',O)+b(28,118,144,14,3,G,O)+[84,100,116].map(X=>c(X,125,3.5,D)).join(''),
 sebil:()=>b(66,4,68,42,14,'#8fc7ea',O)+b(56,44,88,110,8,'#f7f6f3',O)+b(66,58,68,40,5,D)+b(76,64,12,14,2,'#4aa3ff')+b(112,64,12,14,2,RD)+b(70,94,60,5,2,G),
 /* iklim */
 klima:()=>b(26,32,148,52,14,'#f7f6f3',O)+b(38,68,124,7,3,D)+c(156,46,4,RD)+l('M62 96c-10 12 10 18 0 32M100 96c-10 12 10 18 0 38M138 96c-10 12 10 18 0 32','#7fa3cb',7),
 mobilklima:()=>b(58,14,84,130,14,'#f7f6f3',O)+[0,1,2,3].map(i=>l(`M70 ${32+i*10}h60`,G,4)).join('')+b(80,80,40,14,4,N)+c(74,148,7,D)+c(126,148,7,D)+l('M142 100c26 0 14-60 36-60','#d9dadd',14),
 vantilator:x=>l('M100 100v38',G,8)+b(66,136,68,12,6,D)+c(100,60,52,'#ffffff55',`stroke="${G}" stroke-width="5"`)+[0,120,240].map(a=>`<path transform="rotate(${a} 100 60)" d="M100 60c-20-10-18-40 4-42 12 12 6 30-4 42z" fill="${x==='#d3d5da'?'#7fa3cb':x}" ${O}/>`).join('')+c(100,60,8,D),
 kulefan:x=>b(74,6,52,132,16,x,O)+[0,1,2,3,4,5,6].map(i=>l(`M86 ${38+i*13}h28`,'#0005',4)).join('')+c(100,20,5,'#4aa3ff')+`<ellipse cx="100" cy="144" rx="42" ry="9" fill="${D}"/>`,
 elfan:x=>c(100,52,44,x,O)+c(100,52,33,'#fff9')+[0,90,180,270].map(a=>`<ellipse transform="rotate(${a} 100 52)" cx="100" cy="36" rx="8" ry="15" fill="${x}" ${O}/>`).join('')+c(100,52,6,D)+b(88,94,24,58,10,x,O)+c(100,112,4,D),
 havatemiz:x=>b(54,10,92,142,18,x==='#d3d5da'?'#f7f6f3':x,O)+c(100,34,12,N)+c(100,34,5,'#4dd08a')+[0,1,2,3,4,5].map(r=>[0,1,2,3,4,5].map(i=>c(68+i*13,66+r*13,3,'#0003')).join('')).join(''),
 sogutucu:x=>b(56,6,88,140,10,x==='#d3d5da'?'#f7f6f3':x,O)+b(68,18,64,52,5,N)+[0,1,2,3].map(i=>l(`M74 ${27+i*11}h52`,G,3)).join('')+b(68,92,64,40,5,'#8fc7ea')+l('M72 108c10-8 18 8 28 0s18 8 28 0','#fff',4)+c(70,150,6,D)+c(130,150,6,D),
 nemlendirici:x=>p('M64 66h72c14 26 12 82-4 82H68c-16 0-18-56-4-82z',x==='#d3d5da'?'#f7f6f3':x,O)+l('M88 54c-10-12 10-18 0-34M112 54c-10-12 10-18 0-34','#8fc7ea',8)+c(100,114,8,'#4aa3ff'),
 isitici:()=>b(28,28,144,104,8,D,O)+[0,1,2,3,4].map(i=>l(`M44 ${46+i*17}h112`,'#ff8a4a',6)).join('')+b(46,132,16,14,2,G)+b(138,132,16,14,2,G),
 /* kamera */
 fotograf:x=>p('M74 40l8-14h36l8 14z',x,O)+b(30,38,140,88,14,x,O)+c(100,82,34,D)+c(100,82,22,N)+c(92,74,7,'#8fa8d8')+c(150,56,6,YL),
 cocukkamera:x=>b(34,32,132,98,28,x,O)+c(84,82,30,'#fff',O)+c(84,82,20,N)+c(77,75,6,'#8fa8d8')+c(140,62,9,YL)+p('M46 34 54 12l18 20zM128 32l18-20 8 22z',x,O)+l('M130 98c6 8 16 8 22 0',D,4),
 anlikfoto:x=>b(34,18,132,82,14,x,O)+c(100,60,28,D)+c(100,60,17,N)+c(93,53,5,'#8fa8d8')+b(138,30,16,12,3,YL)+b(58,96,84,58,3,'#fff',O)+scr(66,102,68,34,2),
 drone:x=>l('M60 46 140 112M140 46 60 112',G,8)+b(74,58,52,42,14,x,O)+[[50,40],[150,40],[50,118],[150,118]].map(([X,y])=>`<ellipse cx="${X}" cy="${y}" rx="32" ry="8" fill="#7fa3cb99" ${O}/>`+c(X,y,5,D)).join('')+lens(100,92,8),
 aksiyon:x=>b(44,30,112,96,14,x==='#d3d5da'?'#3a3d45':x,O)+c(120,64,24,D,O)+lens(120,64,15)+b(56,44,34,26,4,N)+b(56,88,34,8,3,'#4aa3ff')+c(146,40,3,RD),
 gimbal:()=>b(84,78,30,76,13,D,O)+c(99,96,6,RD)+l('M100 78V60c40 0 42-10 42-34',G,10)+`<g transform="rotate(-14 90 36)">`+b(34,12,96,46,7,N,O)+scr(40,17,84,36,3)+'</g>',
 guvenlik:x=>c(100,62,46,x==='#d3d5da'?'#f7f6f3':x,O)+c(100,62,28,D)+lens(100,62,15)+c(100,28,3,'#4dd08a')+p('M74 104h52l12 40H62z',x==='#d3d5da'?'#f7f6f3':x,O),
 /* çanta */
 sirtcanta:x=>l('M84 22c0-18 32-18 32 0',D,7)+p('M52 62c0-34 20-46 48-46s48 12 48 46v78a12 12 0 0 1-12 12H64a12 12 0 0 1-12-12z',x,O)+b(66,86,68,52,10,'#0003')+l('M68 60h64','#0005',4)+b(94,94,12,16,3,YL),
 evrak:x=>l('M80 44V28h40v16',D,8)+b(24,42,152,96,12,x,O)+l('M24 82h152','#0004',3)+b(90,74,20,18,4,YL,O),
 sleeve:x=>b(22,34,156,96,12,x,O)+l('M32 48h136','#fff9',3)+c(160,48,5,YL)+b(40,68,46,6,3,'#0002'),
 /* aksesuar */
 aractutucu:()=>b(66,10,68,106,10,N,O)+scr(71,15,58,96,6)+b(56,56,14,30,4,D)+b(130,56,14,30,4,D)+l('M100 116v18',G,10)+`<ellipse cx="100" cy="144" rx="36" ry="9" fill="${D}"/>`,
 takip:x=>c(100,80,46,x==='#d3d5da'?'#f7f6f3':x,O)+c(100,80,32,'#c9ccd2',O)+l('M86 70c8-8 20-8 28 0M92 80c5-5 11-5 16 0',D,4)+c(100,92,4,D),
 askı:x=>l('M56 20c-30 60 10 130 44 118s74-58 44-118','#0005',12)+l('M56 20c-30 60 10 130 44 118s74-58 44-118',x,9)+b(46,8,20,22,5,G,O)+b(134,8,20,22,5,G,O),
 cuzdan:x=>b(52,16,96,128,12,x,O)+b(62,28,76,36,4,'#fff9',O)+b(62,42,76,40,4,YL,O)+b(56,58,88,82,8,x,O)+c(100,102,18,'none','stroke="#fff9" stroke-width="4"'),
 kripto:x=>b(30,50,140,60,14,x,O)+b(44,62,70,36,5,N)+b(52,74,34,5,2,'#7be08a')+b(52,84,22,5,2,'#7be08a')+c(146,80,14,D),
 uydu:()=>b(16,72,168,50,8,D,O)+b(30,84,48,22,3,N)+b(36,90,28,9,1,'#7be08a')+c(156,96,9,G)+c(132,96,4,RD)+l('M64 72 44 20M136 72l20-52',G,5),
 kumanda:()=>b(74,4,52,150,16,D,O)+c(100,24,6,RD)+c(100,58,18,G)+c(100,58,7,D)+[0,1,2].map(r=>[86,100,114].map(X=>c(X,90+r*16,4.5,'#fffb')).join('')).join(''),
 cerceve:()=>b(16,26,168,106,3,'#a9794a',O)+b(26,36,148,86,1,'#f3f0e6',O)+scr(36,44,128,70,1),
 stand:()=>p('M40 24h108l22 66H56z',G,O)+scr(54,30,88,50,3)+p('M46 92h130l6 12H52z',D,O)+l('M70 104 54 142M150 104l14 38M44 144h132',G,8),
 selfie:()=>c(100,56,42,'none','stroke="#fff1b8" stroke-width="15"')+c(100,56,42,'none','stroke="#c9a24b" stroke-width="1.5"')+b(86,34,28,46,5,N,O)+l('M100 98v36M100 128l-28 22M100 128l28 22',D,6),
 pompa:x=>b(52,28,84,108,16,x==='#d3d5da'?'#3a3d45':x,O)+b(64,42,60,28,5,N)+b(74,51,26,10,2,'#7be08a')+c(94,96,15,RD)+l('M136 50c40 0 30 60 14 78',D,8),
 gozluk:()=>b(26,56,62,50,20,N,O)+b(112,56,62,50,20,N,O)+l('M88 72c8-6 16-6 24 0M26 68 10 56M174 68l16-12',D,8)+l('M42 92 60 66M128 92l18-26','#fff6',5),
 temizmendil:()=>b(38,62,124,82,8,'#4aa3ff',O)+b(56,58,88,14,5,'#fff',O)+p('M72 64c-6-28 12-44 28-34 10-16 34-4 28 34z','#fff',O)+c(100,108,16,'#fffb'),
 yakakamera:()=>b(62,16,76,128,14,D,O)+lens(100,52,20)+c(80,90,5,RD)+b(76,106,48,22,4,'#4a4d55'),
 /* diğer */
 monitor:x=>b(22,20,156,96,6,x==='#d3d5da'?D:x,O)+scr(28,26,144,82,3)+b(92,116,16,20,1,G)+b(62,134,76,9,4,D),
 monitorkavis:()=>p('M14 26c56 14 116 14 172 0v88c-56-14-116-14-172 0z',D,O)+p('M22 36c52 12 104 12 156 0v68c-52-12-104-12-156 0z',N)+p('M22 90 80 58l98 40v6c-52-12-104-12-156 0z',RD)+l('M100 108v26M66 140l34-10 34 10',G,8),
 bisiklet:x=>[[46,108],[154,108]].map(([X,y])=>c(X,y,32,'none',`stroke="${D}" stroke-width="7"`)+c(X,y,4,G)).join('')+l('M46 108 76 56h56l22 52M76 56l22 52h-52M98 108l34-52',x==='#d3d5da'?RD:x,8)+l('M64 48h24M132 56l-6-22h20',D,7),
 cocukmotor:x=>p('M48 92c0-30 40-30 62-28l22-28h14l12 48c0 18-14 22-28 22H60c-8 0-12-6-12-14z',x==='#d3d5da'?RD:x,O)+[52,150].map(X=>c(X,122,23,D)+c(X,122,9,G)).join('')+l('M120 34h34',D,8),
 denizscooter:x=>p('M36 84c0-26 30-40 64-40s64 14 64 40-30 40-64 40-64-14-64-40z',x==='#d3d5da'?'#4a9bd8':x,O)+c(100,84,24,D)+[0,120,240].map(a=>`<path transform="rotate(${a} 100 84)" d="M100 84c-10-6-8-18 2-20 6 6 4 14-2 20z" fill="${G}"/>`).join('')+l('M40 62 18 44M160 62l22-18',D,9)+l('M20 146c14-10 26 10 40 0s26 10 40 0 26 10 40 0 26 10 40 0','#8fc7ea',6),
 kart:()=>b(18,34,164,96,12,N,O)+b(32,54,30,24,4,'#c9a24b')+b(32,96,90,8,4,'#fff9')+b(32,110,54,6,3,'#fff6')+c(148,64,14,RD),
 kartus:()=>p('M46 30h108v90l-16 20H62l-16-20z',D,O)+b(58,44,84,48,4,'#fff')+b(68,56,20,26,2,D)+c(114,69,10,'#4aa3ff')+b(76,134,48,12,3,G),
 perde:()=>b(20,12,160,14,6,D)+b(28,24,144,96,1,'#fff',O)+b(36,32,128,80,1,'#eef2f7')+l('M100 120v18M88 142h24',G,5),
 kalem:x=>`<g transform="rotate(38 100 80)">`+b(90,4,20,122,8,x,O)+p('M90 124h20l-10 26z',D)+b(90,22,20,6,0,'#0003')+'</g>',
 ampul:()=>p('M76 104h48v16a10 10 0 0 1-10 10H86a10 10 0 0 1-10-10z',G,O)+p('M100 12a44 44 0 0 1 26 80c-4 4-4 8-4 14H78c0-6 0-10-4-14a44 44 0 0 1 26-80z',YL,O)+l('M88 104V76l12 8 12-8v28',RD,5),
 kosel:()=>l('M112 14v128',D,9)+l('M112 14v128','#b06bff',4)+`<ellipse cx="112" cy="146" rx="40" ry="8" fill="${D}"/>`+p('M104 16C60 40 56 110 104 134z','#ff7a9a66')+p('M120 16c44 24 48 94 0 118z','#4aa3ff66'),
 ledserit:()=>scr(44,34,112,70,4)+b(44,34,112,70,4,'none',`stroke="${D}" stroke-width="5"`)+b(32,22,136,94,12,'none','stroke="#b06bff" stroke-width="7" stroke-dasharray="26 8"')+p('M80 118h40l8 22H72z',D),
 evhayvan:x=>p('M44 92h112l14 50H30z',x==='#d3d5da'?'#7fa3cb':x,O)+`<ellipse cx="100" cy="92" rx="56" ry="13" fill="#cfe9f7" ${O}/>`+c(100,48,15,D)+[[76,38],[90,22],[110,22],[124,38]].map(([X,y])=>c(X,y,8,D)).join(''),
 zil:()=>b(68,6,64,148,20,D,O)+lens(100,42,20)+c(100,108,20,G)+c(100,108,14,'none','stroke="#4aa3ff" stroke-width="4"'),
 sensor:()=>b(28,38,84,84,20,'#f7f6f3',O)+c(70,80,20,'#d9dadd')+c(70,80,5,'#4dd08a')+b(126,28,18,104,5,'#f7f6f3',O)+b(150,50,14,60,4,'#f7f6f3',O),
 nem:()=>b(36,30,128,100,20,'#f7f6f3',O)+b(50,46,100,44,6,'#dfe6d8')+[0,1,2].map(i=>b(60+i*20,54,12,28,3,D)).join('')+c(138,60,4,'none',`stroke="${D}" stroke-width="3"`)+p('M100 98c-10 12-8 20 0 20s10-8 0-20z','#4aa3ff'),
 sinek:()=>b(60,14,80,134,16,D,O)+b(72,30,56,86,6,'#7a5cff')+[0,1,2,3].map(i=>l(`M${80+i*13} 32v82`,'#fff8',3)).join('')+l('M80 14c0-14 40-14 40 0',G,6),
 dikeyutu:x=>b(62,18,76,44,14,x,O)+b(84,58,32,84,13,x,O)+b(62,14,76,12,4,G)+l('M54 24c-14 4-10 16-24 20M54 40c-14 4-10 16-24 20','#8fc7ea',6)+c(100,84,6,D),
 kazanliutu:x=>b(24,92,152,50,14,x,O)+c(48,118,9,D)+b(120,106,40,16,5,'#8fc7ea')+p('M46 88c4-34 28-46 66-46h30l20 46z',x,O)+l('M88 48c0-24 58-26 58 0',D,10)+b(44,84,120,9,3,G),
 utu:x=>p('M28 118c4-40 34-56 82-56h38l24 56z',x,O)+l('M78 62c0-30 74-34 76 0',D,12)+b(26,118,148,11,4,G)
};
const tv=inc=>{const k=Math.max(32,Math.min(100,+inc||55)),w=96+(k-32)*1.18,h=w*.57,x=100-w/2,y=126-h;return b(x,y,w,h,4,D,O)+scr(x+3,y+3,w-6,h-8,2)+(+inc?`<text x="100" y="${y+h*.45}" text-anchor="middle" dominant-baseline="middle" font-size="${h*.36}" font-weight="800" fill="#fff" stroke="#0007" stroke-width="3" paint-order="stroke">${inc}"</text>`:'')+p(`M${x+w*.2} 126h9l-10 18h-9zM${x+w*.8} 126h-9l10 18h9z`,D)};
Ç.tvkutu=()=>b(30,72,96,54,14,D,O)+c(78,96,10,'#fff6')+b(142,30,30,112,12,G,O)+c(157,50,8,D);
Ç.projkup=x=>b(58,18,84,122,18,x==='#d3d5da'?'#f0f0ee':x,O)+c(100,62,27,D)+c(100,62,17,N)+c(93,55,6,'#8fa8d8')+[0,1,2].map(i=>l(`M76 ${106+i*9}h48`,'#0004',3)).join('')+l('M70 18c0-16 60-16 60 0',D,6);
Ç.tankyazici=()=>b(64,14,72,42,3,'#fff',O)+b(26,54,148,72,10,D,O)+['#1d1d1f','#2fb5e8','#e83e8c',YL].map((k,i)=>b(116+i*13,78,10,34,2,'#fff')+b(116+i*13,90,10,22,2,k)).join('')+b(38,66,34,14,3,'#7be08a')+b(44,104,62,30,2,'#fff',O);
/* Tür kuralları: ilk uyan geçerli. n: adın sadeleştirilmiş hâli */
const kamera=n=>/iphone (air|18e|17e|16e)/.test(n)?(/air/.test(n)?'serit1':'tek'):/iphone/.test(n)?(/pro/.test(n)?'uclu':'dik2')
 :/galaxy|samsung/.test(n)?(/ultra/.test(n)?'sira5':/a0\d/.test(n)?'sira2':'sira3')
 :/redmi note.*pro/.test(n)?'kare4':/redmi note/.test(n)?'kare3':/redmi a/.test(n)?'daire1':/redmi/.test(n)?'dik3':/xiaomi/.test(n)?(/ultra/.test(n)?'daire4':/18 pro/.test(n)?'serit3':'kare2')
 :/pura/.test(n)?'ucgen':/nova/.test(n)?'dik2':/huawei/.test(n)?'daire4'
 :/magic/.test(n)?'daire3':/honor.* x\d/.test(n)?'daire1':/honor.*pro/.test(n)?'dik4':/honor/.test(n)?'kare2'
 :/find/.test(n)?'daire4':/reno/.test(n)?'dik3':/oppo.*pro/.test(n)?'kare4':/oppo/.test(n)?'kare2'
 :/vivo x/.test(n)?'daire3':/vivo v/.test(n)?'dik4':/vivo/.test(n)?'dik2'
 :/camon/.test(n)?'daire3':/pova/.test(n)?'ucgen':/slim/.test(n)?'serit1':/spark/.test(n)?'dik3'
 :/omix.*icon/.test(n)?'uclu':/omix/.test(n)?'kare3':'kare2';
const K={
 'telefon':n=>/tuslu/.test(n)?'tuslu':/flip/.test(n)?'kapakli':/fold|katlan|mate x|iphone duo/.test(n)?'kitap':'tel:'+kamera(n),
 'kilif ve koruma':n=>/airpods/.test(n)?'airpodskilif':/macbook/.test(n)?'macbookkilif':/ipad|tablet|galaxy tab|\bs11\b|\btrf\b/.test(n)?(/ekran koru|cam ekran|nano|film/.test(n)?'film':'tabletkilif'):/watch|saat/.test(n)?'kordon':/lens/.test(n)?'lensk':/ekran koru|kirilmaz|temperli|privacy|hayalet|ekran cam|nano premium|nano ekran/.test(n)?'film':/flip/.test(n)?'flipkapak':/fold|iphone duo/.test(n)?'kitapkapak':'kap:'+(/iphone|galaxy|redmi|pura/.test(n)?kamera(n):'uclu')};
const L={
 'tablet':[[/kobo|e rdr|kitap okuyucu/,'ekitap'],[/klavye|kalem|keyboard|bundle/,'tabletk'],[/./,'tablet']],
 'bilgisayar':[[/mac mini|mac studio/,'minipc'],[/imac|\baio\b|all in one/,'hepsibir'],[/quantum gaming (hyper|shadow|sirius|snap|storm)|\btd3\b|masaustu|\btuf t500|rog g700/,'kasa'],[/rtx|rog|\btuf\b|nitro|victus|legion|\bloq\b|excalibur|omen|\babra\b|tulpar/,'oyunlaptop'],[/./,'laptop']],
 'akilli saat':[[/cocuk|kids|family|kidi|movetime|mt4\dx|w200a/,'saatcocuk'],[/apple.*ultra/,'saatultra'],[/huawei band|watch d/,'bileklik'],[/apple|watch fit|tempus|watch 6 lite|redmi watch|ares|choice|active|x5i/,'saatkare'],[/./,'saatyuvarlak']],
 'kulaklik':[[/airpods(?! max)/,'tws'],[/yastik|yastig|kafa bandi/,'yastik'],[/cloud|headset|arctis|gaming|oyuncu|inzone|kraken|blackshark|barracuda/,'oyuncukulak'],[/\bclip|freeclip|klips|aeroclip|earcuff|opendots|c50/,'klips'],[/openfit|openrun|open run|kancali|openear|sport|aerofit|powerbeats|acik kulak|\bows\b|opengo|ultra open/,'kanca'],[/earpods|(kablolu|jack|lightning|type c?).*(kulak ?ici|kulaklik)|c100si|kulak ici.*kablolu/,'kablolukulak'],[/kulak ?ust|kafa ?ust|airpods max|headphone|\boe\b|tune ?(5|7)\d0|wh-?(1000|ch)|ult wear|space 2|q11|q30|\bmax6|quietcomfort (ultra )?kulaklik|accentum|momentum|studio pro|solo|soundlife|cocuk|bandi|h2049|maxi/,'kafaustu'],[/space a40|sleep|galaxy buds|liberty|wf-?1000|quietcomfort|momentum/,'twsmini'],[/./,'tws']],
 'hoparlor ve ses':[[/yaka|dji mic/,'yakamik'],[/mikrofon|yeti/,'mikrofon'],[/soundbar|sound suite|sinema|subwoofer|kanal|av alici|enchant|lifestyle|\bhw (b|q)|ray ?danz/,'soundbar'],[/party ?box|parti|tower|xboom|partylight|rave|frekans|bh 28|taraftar|ult ?(50|70|field (5|7))|1100/,'parti'],[/marshall|acton|emberton|woburn|heston|kilburn|middleton|tuner/,'retrohop'],[/homepod|luna|aura|onyx|soundsticks|wifi hoparlor|gece lamba|space station/,'evhop'],[/./,'hopsil']],
 'sarj ve kablo':[[/solar panel/,'solar'],[/solix|power 1000|guc (kaynagi|istasyonu)|battery 200/,'guc'],[/priz|akim korum/,'priz'],[/cat ?\d|ag kablosu|network/,'agkablo'],[/hdmi|displayport|hdtv|vga/,'hdmi'],[/(powerbank|mah|recharger).*(magsafe|manyetik|magnet|kablosuz|qi2|maggo)|(magsafe|qi2|magnet).*(powerbank|mah)|recharger m\b/,'manyetikpb'],[/powerbank|\d ?mah|recharger|tasinabilir sarj/,'powerbank'],[/magsafe pil/,'manyetikpb'],[/arac/,'aracsarj'],[/stand|3in1|4 in 1|quattro/,'sarjstand'],[/magsafe|kablosuz sarj|qi2|watch manyetik|wireless charger|magneticeasy|aircharger/,'kablosuzsarj'],[/bluetooth|carplay|otg|jack|aux|cevirici|donusturucu/,'donusturucu'],[/adaptor|charger|sarj (cihazi|aleti)|gan|priz|dual port|\bport\b/,'adaptor'],[/kablo|cable|type|lightning/,'kablo'],[/./,'adaptor']],
 'oyun':[[/diskli konsol|disc drive/,'konsol'],[/micro ?sd/,'hafizakart'],[/kamera/,'guvenlik'],[/kontrolcu|power up/,'kol'],[/araba|uzaktan kumandali/,'araba'],[/direksiyon|driving|pedal|truck/,'direksiyon'],[/joy con|gamepad|controller|kolu?\b|dualsense|dualshock|kumanda/,'kol'],[/switch 2 konsol|gamestation go|go gamer|gamer v|pixel player|retro/,'elkonsol'],[/konsol|playstation 5|bundle|ps5/,'konsol'],[/oyun|edition|mario|zelda|yoshi/,'oyunkutu'],[/./,'kol']],
 'bilgisayar donanimi':[[/usb adaptor|nano usb|kablosuz adaptor|bluetooth.*usb|pcie/,'usbhub'],[/kart okuyucu/,'usbhub'],[/klavye.*mouse|combo|mouse.*klavye|mk\d{3}/,'klavyeset'],[/mouse ?pad|qck|gigantus|firefly|gmp/,'pad'],[/mouse|deathadder|basilisk|viper|cobra|aerox|rival|pulsefire|superlight|mx (master|anywhere|vertical)|lift|g402|g502|m\d{3}|superstrike|img \d|iwm/,'mouse'],[/klavye|keys|k\d{3}|huntsman|blackwidow|apex|alloy|ikg|keyboard|rapid|g512|g316/,'klavye'],[/hafiza kart|microsd(?!.*(hub|type|usb))|pro (endurance|ultimate)|t7 micro/,'hafizakart'],[/passport|canvio|harddisk|hard disk|ssd|\d tb/,'disk'],[/bellek|dual drive/,'bellek'],[/halo|deco|mesh|x1 pro|x3 pro/,'mesh'],[/router|yonlendirici|mbps|modem|\b4g\b|menzil|powerline|wi fi/,'router'],[/hub|ethernet|adaptor|usb|connect/,'usbhub'],[/sogutucu/,'stand'],[/./,'usbhub']],
 'supurge ve temizlik':[[/cam (sil|temiz)|winbot|\bwv\b/,'camrobot'],[/solusyon|deterjan|temizleyici 1 l|probiotic|rm 519/,'cozelti'],[/(robot|romo|deebot|roborock|conga|qrevo|saros|\bx\d0|mop\d).*(istasyon|ultra|omni|plus|complete)/,'robotist'],[/robot|deebot|roborock (q|s)|homerun/,'robot'],[/buhar(?!.*supurge)|steam (temiz|buhar)/,'buhar'],[/islak|floor one|clean ?wash|pencilwash|mop|hydra|aqua|fcv|\bh1\d/,'islak'],[/torba|toz torb|kablolu|big ball|marathon|powerpro|elektrikli supurge|hali|spot|cyclonic/,'torbali'],[/./,'dik']],
 'kisisel bakim':[[/masaj/,'masaj'],[/airwrap/,'airstyler'],[/airstrait|corrale/,'duzlestirici'],[/tarti/,'tarti'],[/agiz dus/,'agizdusu'],[/dis firca|sonicare|oral|diamond clean/,'diyfirca'],[/ipl|lazer|lumea|sateen/,'ipl'],[/epila|silk|tuy al|bre\d/,'epilator'],[/sakal|bakim kiti|bakim seti|trimmer|sac kesme|oneblade|1 arada.*erkek|erkek ba|body groom|\bmg\d/,'trimmer'],[/tiras/,'tiras'],[/duzlestir|straight|masa|bukle|curl|hb 6450|plate/,'duzlestirici'],[/airwrap|sekillendir|styler|flexstyle|glam|speedstyle|coanda|style|firca/,'airstyler'],[/kurut|supersonic|dryer|fon maki/,'kurutma'],[/maske/,'ipl'],[/./,'trimmer']],
 'mutfak':[[/cekirdek/,'kahvecek'],[/dondurma|slushi|swirl/,'dondurma'],[/buz makine/,'buz'],[/damacana/,'supompa'],[/tarti/,'mtarti'],[/travel mug/,'kup'],[/sut kopurt|aeroccino|nanofoamer|baristina/,'sutkop'],[/kirec|yag temizleme/,'kahvecek'],[/turk kahve|okka|cezve|kozde|hatir/,'cezve'],[/cay mak/,'caymak'],[/su isit/,'kettle'],[/tost|izgara|grill|panini|waffle/,'tost'],[/airfryer|crispi|fritoz/,'airfryer'],[/mikser(?!.*stand)/,'mikser'],[/stand mikser|chef baker|mutfak sefi/,'mutfakrobot'],[/el blender|blender set|stick|multiquick|vena|rendeli/,'elblender'],[/blender|dograyici|juicer|perfect mix|blendsense/,'blender'],[/./,'espresso']],
 'beyaz esya':[[/sebil/,'sebil'],[/gardirop|gardrop|side by|gc l24|gc g22|gc-?v31/,'buzdolabicift'],[/bulasik/,'bulasik'],[/\d ?kg yikama/,'camasir'],[/kurutma (mak)?(?!.*yikama)|gpdh|gentlecare/,'kurutmamak'],[/camasir|yikama|washassist|steamcare|autosense|ecobubble/,'camasir'],[/mikrodalga/,'mikrodalga'],[/davlumbaz/,'davlumbaz'],[/ocak|bridge/,'ocak'],[/firin|steam|surroundcook|cook/,'firin'],[/buzdolab|dondurucu|no frost|kgn|gsv/,'buzdolabi'],[/./,'buzdolabi']],
 'iklimlendirme':[[/mobil klima/,'mobilklima'],[/spreyi/,'cozelti'],[/heater|isitic/,'isitici'],[/klima|btu/,'klima'],[/el fani/,'elfan'],[/sogutucu|serinletici(?! kule)/,'sogutucu'],[/nemlendir|buhar puskurt/,'nemlendirici'],[/hava temiz|purifier|filtre/,'havatemiz'],[/kule|tower|turboblade|cool/,'kulefan'],[/./,'vantilator']],
 'kamera ve drone':[[/drone|avata|lito|mini 5/,'drone'],[/gimbal|osmo (mobile|pocket)|selfie/,'gimbal'],[/baskili|polaroid/,'anlikfoto'],[/cocuk/,'cocukkamera'],[/aksiyon|osmo|gopro|360 ii/,'aksiyon'],[/vucut/,'yakakamera'],[/guvenlik|tapo|ezviz|mercusys|wi fi|akilli|ic mekan|bebek/,'guvenlik'],[/./,'fotograf']],
 'canta':[[/sirt cant|sirt|seyahat|\b2\d ?l/,'sirtcanta'],[/kabuk|sleeve/,'sleeve'],[/./,'evrak']],
 'aksesuar':[[/tag\b|takip/,'takip'],[/aski/,'askı'],[/kripto/,'kripto'],[/cuzdan|kartlik|kart/,'cuzdan'],[/uydu/,'uydu'],[/uzaktan kumanda/,'kumanda'],[/cerceve/,'cerceve'],[/selfie|aydinlatma|isigi/,'selfie'],[/pompa/,'pompa'],[/gozluk/,'gozluk'],[/mendil|temiz/,'temizmendil'],[/carplay|carlinkit|cevirici|cogaltici/,'donusturucu'],[/laptop|notebook|power base|led ?lcd/,'stand'],[/tutucu|arac|stand/,'aractutucu'],[/magsafe/,'cuzdan']],
 'monitor':[[/kavis|curved|34 |odyssey g5 uw|34g/,'monitorkavis'],[/./,'monitor']],
 'scooter ve bisiklet':[[/bisiklet/,'bisiklet'],[/jetty/,'cocukmotor'],[/deniz/,'denizscooter']],
 'hizmet ve yazilim':[[/office|windows|365|lisans/,'kart']],
 'yazici':[[/kartus/,'kartus'],[/tank|l\d{4}|g3\d/,'tankyazici']],
 'projeksiyon':[[/perde|fixed frame/,'perde'],[/mogo|elfin|vibe|capsule|flip|p1/,'projkup']],
 'tablet kalemi ve klavye':[[/keyboard|klavye|folio/,'tabletk'],[/./,'kalem']],
 'akilli ev':[[/ampul|hue|fil st/,'ampul'],[/sync box|led ambiyans/,'ledserit'],[/lamba/,'kosel'],[/hayvan|kedi|kopek|mama|tuvalet/,'evhayvan'],[/kapi/,'zil'],[/sensor/,'sensor'],[/sicaklik|nem/,'nem'],[/sinek/,'sinek']],
 'utu':[[/kazan|jenerator|perfect ?care|psg/,'kazanliutu'],[/el utu|duzlestir|ultimate pure/,'dikeyutu'],[/./,'utu']],
 'televizyon':[[/apple tv/,'tvkutu']],
 'saat kordonu':[[/./,'kordon']]};
const sade=s=>String(s).toLocaleLowerCase('tr').replace(/[ıçşğüöâ]/g,x=>({'ı':'i','ç':'c','ş':'s','ğ':'g','ü':'u','ö':'o','â':'a'})[x]).replace(/\s+/g,' ').trim();
const M=new Map();
const tur=(kat,ad)=>{const a=kat+'|'+ad;if(M.has(a))return M.get(a);const k=sade(kat),n=sade(ad);let t=K[k]?K[k](n):((L[k]||[]).find(([r])=>r.test(n))||[0,''])[1];if(k==='televizyon'&&!t)t='tv:'+((n.match(/(\d{2,3}) inc/)||[])[1]||'');M.set(a,t);return t};
const ciz=(t,x,marka='')=>{if(!t)return'';sahne=[...marka].reduce((a,ch)=>a*31+ch.charCodeAt(0)>>>0,0);const[a,k]=t.split(':');return a==='tv'?tv(k):a==='tel'?tel(x,k):a==='kap'?kapak(x,k):Ç[a]?Ç[a](x):''};
return{tur,ciz,hepsi:()=>[...Object.keys(KAM).map(k=>'tel:'+k),'kap:uclu',...Object.keys(Ç)]}})();
if(typeof module!=='undefined')module.exports=Cizim;
