/* Excel satırlarını ürüne çevirir ve mevcut listeyle karşılaştırır. Ürün: {p:[kategori,marka,model,seçenek,renk], sap, d?} */
const SapExcel=(()=>{
const MAP={'ı':'i','İ':'i','I':'i','ş':'s','Ş':'s','ğ':'g','Ğ':'g','ü':'u','Ü':'u','ö':'o','Ö':'o','ç':'c','Ç':'c','â':'a','î':'i','\u00a0':' '};
/* Harf sayısını korur, böylece konumlar özgün metinle aynı kalır */
const fold=s=>Array.from(String(s),c=>MAP[c]??(c.toLowerCase().length===c.length?c.toLowerCase():c)).join('');
const clean=s=>String(s??'').replace(/[\s\u00a0]+/g,' ').trim();
const key=p=>p.map(x=>fold(clean(x))).join('|');
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');

function read(file){return new Promise(async(ok,no)=>{let w;try{
  const buf=await file.arrayBuffer();w=new Worker('okuyucu.js?v=1');
  const t=setTimeout(()=>{w.terminate();no(new Error('zaman'))},60000);
  w.onmessage=e=>{clearTimeout(t);w.terminate();e.data.error?no(new Error(e.data.error)):ok(e.data.sheets)};
  w.onerror=()=>{clearTimeout(t);w.terminate();no(new Error('okuyucu'))};
  w.postMessage({buf,csv:/\.(csv|txt)$/i.test(file.name)},[buf])}catch(x){w?.terminate();no(x)}})}

/* ---- Sütunları tanı ---- */
const ROLES=[
 ['kod',[/^sap/,/\bsap\b/,/malzeme (kodu|no|num)/,/^material( number| no)?$/,/urun (kodu|no)/,/stok (kodu|no)/,/^sku$/,/^malzeme$/,/^kod(u)?$/]],
 ['cat',[/kategori/,/mal grubu( tanimi| adi)?$/,/urun grubu( tanimi| adi)?$/,/^(grup|reyon|category|tur|tip)$/]],
 ['brand',[/^marka/,/^brand/,/uretici/]],
 ['s',[/^hafiza/,/kapasite/,/depolama/,/^gb$/,/storage/,/^boyut/,/donanim/]],
 ['c',[/renk/,/colou?r/]],
 ['model',[/^model( adi)?$/,/^model/]],
 ['desc',[/(malzeme|urun|stok) (tanimi|adi|aciklamasi|kisa metni|ismi)/,/kisa metin/,/aciklama/,/tanim/,/description/,/^urun$/,/^(ad|adi|isim)$/]]];
const code=v=>{if(typeof v==='number')return Number.isInteger(v)&&v>0?String(v):'';let t=clean(v).replace(/ /g,'').replace(/^'/,'');if(/^\d+\.0+$/.test(t))t=t.replace(/\.0+$/,'');if(/^0+\d+$/.test(t))t=t.replace(/^0+/,'');return t};
const okCode=t=>/^[A-Za-z0-9._\-\/]{4,24}$/.test(t)&&/\d/.test(t)&&!/^\d[.,]?\d*e\+?\d+$/i.test(t);
const likely=t=>/^(1000000\d{5}|1\d{8}|78\d{7})$/.test(t);
function guess(rows){
  let head=-1,map={},best=0;
  rows.slice(0,40).forEach((r,i)=>{const m={},used=new Set();
    for(const[role,res]of ROLES)for(const re of res){const j=r.findIndex((c,k)=>!used.has(k)&&typeof c==='string'&&c.length<60&&!(role==='kod'&&/eski|old|barkod/.test(fold(c)))&&re.test(fold(clean(c))));if(j>=0){m[role]=j;used.add(j);break}}
    const n=Object.keys(m).length;if(n>best&&(n>1||m.kod!==undefined)){best=n;head=i;map=m}});
  const body=rows.slice(head+1).filter(r=>r.some(c=>clean(c)!=='')).slice(0,400),W=Math.max(0,...body.map(r=>r.length));
  const share=(j,f)=>{const v=body.map(r=>r[j]).filter(c=>clean(c)!=='');return v.length?v.filter(f).length/v.length*Math.min(1,v.length/(body.length*.5||1)):0};
  let top=-1,ts=0;for(let j=0;j<W;j++){const s=share(j,c=>likely(code(c)));if(s>ts){ts=s;top=j}}
  if(map.kod===undefined||share(map.kod,c=>okCode(code(c)))<.3){if(ts>.4){for(const k in map)if(map[k]===top)delete map[k];map.kod=top}else if(map.kod!==undefined&&share(map.kod,c=>okCode(code(c)))<.3)delete map.kod}
  if(map.desc===undefined&&map.model===undefined){let bj=-1,bl=8;for(let j=0;j<W;j++){if(Object.values(map).includes(j))continue;const v=body.map(r=>r[j]).filter(c=>typeof c==='string'&&/[a-zçğıöşü]/i.test(c));if(v.length<body.length*.4)continue;const l=v.reduce((a,c)=>a+c.length,0)/v.length;if(l>bl){bl=l;bj=j}}if(bj>=0)map.desc=bj}
  return{head,map,score:map.kod===undefined?0:rows.length*(.01+share(map.kod,c=>okCode(code(c)))*.1+share(map.kod,c=>/^1000000\d{5}$/.test(code(c))))}}

/* ---- Tek hücredeki ürün adını ayır ---- */
const BRANDS=['Apple','Samsung','Xiaomi','Oppo','Honor','Huawei','Vivo','Tecno','General Mobile','Realme','Infinix','Reeder','Casper','TCL','Nokia','OnePlus','Google','Lenovo','Asus','Acer','HP','Dell','MSI','Monster','JBL','Sony','Philips','Anker','Baseus','Ttec','Preo','Bose','Beats','Marshall','Logitech','Garmin','Amazfit','Belkin','Spigen','Ugreen','Hometech','Teclast','LG','Grundig','Dyson','Shaza','Dreame','Wiwu','SteelSeries','Electrolux','Skinarma','Zore','Guess','Inca','DJI','Bood','Nintendo','Shark','Arzum','Razer','TP-Link','Braun','Havit','Roborock','Hama','Dijitsu','Karcher','Tefal','Lenyes','HyperX','Mack','Mercusys','Ledger','HKM Tech','Corby','Harman Kardon','Thule','Pitaka','Unoki','Bosch','Tribit','Truebo','Ninja','Ecovacs','Samsonite','Benks','Thomson','Arnica','Mova','Hisense','Fakir','Remington','Xgimi','Youngkit','Nespresso','Omix','Lamy','Microsoft','Shokz','Bilicra','iClever','Epson','Canon','Goldmaster','Revlon','Hori','Celly','Dexim','Govee','Rowenta','Kobo','Zeblaze','SKG','Baymak','Ulike','Soundcore','Tineco','Skyjet','Carlinkit','BaByliss','Kaspersky','Recci','DeLonghi','Polaroid','Cecotec','Ezviz','Plaud','Gree','Navee','Wahl','Tchibo','Petkit','Sennheiser','PowerA','WD','Segway','Toshiba','Wiky','SanDisk','GoPro','Kenwood','Karaca','Hohem','Axen','Alcatel','Arçelik','Beko','Vestel','Siemens','Profilo','Vivanco','Fujifilm','Instax','Kingston','Seagate','Lexar','Xerox','Brother','Nothing','Case Logic','Cellularline','Quantum','Mukuta','Kiwi','Xenon','Aventor','Rks','Go Des'];
/* Dosyada farklı yazılan markalar */
const ALIAS={'cellular line':'Cellularline','cellular':'Cellularline','tp link':'TP-Link',tplink:'TP-Link','hkm':'HKM Tech',xaomi:'Xiaomi','de longhi':'DeLonghi','harman':'Harman Kardon','general':'General Mobile','music sound':'Cellularline'};
const STOP=/^(akilli|kablosuz|dayanikli|cocuk|tekno|iphone|ipad|galaxy|next|dijital|siber|on|arka|orijinal|orjinal|universal|bluetooth|usb|type|led|smart|yeni|uzatilmis|ek|music|xbox|playstation|arctis|commence|my)$/;
const COLORS={siyah:'Siyah',beyaz:'Beyaz',mavi:'Mavi',yesil:'Yeşil',kirmizi:'Kırmızı',pembe:'Pembe',mor:'Mor',sari:'Sarı',turuncu:'Turuncu',gri:'Gri',gumus:'Gümüş',altin:'Altın',lacivert:'Lacivert',krem:'Krem',bej:'Bej',kahverengi:'Kahverengi',bordo:'Bordo',turkuaz:'Turkuaz',lila:'Lila',lavanta:'Lavanta',grafit:'Grafit',titanyum:'Titanyum',antrasit:'Antrasit',burgonya:'Burgonya',black:'Siyah',white:'Beyaz',blue:'Mavi',green:'Yeşil',red:'Kırmızı',pink:'Pembe',purple:'Mor',yellow:'Sarı',orange:'Turuncu',gray:'Gri',grey:'Gri',silver:'Gümüş',gold:'Altın',navy:'Lacivert',cream:'Krem',beige:'Bej',graphite:'Grafit',midnight:'Gece Yarısı',starlight:'Yıldız Işığı','space gray':'Uzay Grisi','space grey':'Uzay Grisi','space black':'Uzay Siyahı','sky blue':'Gök Mavisi','uzay grisi':'Uzay Grisi','uzay siyahi':'Uzay Siyahı','gece yarisi':'Gece Yarısı','yildiz isigi':'Yıldız Işığı','koyu mavi':'Koyu Mavi','acik mavi':'Açık Mavi','koyu gri':'Koyu Gri','cosmic orange':'Kozmik Turuncu','deep blue':'Abis',indigo:'Indigo',blush:'Blush',citrus:'Citrus',inox:'Inox',seffaf:'Şeffaf',petrol:'Petrol','kum beji':'Kum Beji',mint:'Mint',brown:'Kahverengi',natural:'Natürel',platinum:'Platin','gul kizili':'Gül Kızılı','gun batimi':'Gün Batımı','ucuk altin rengi':'Uçuk Altın Rengi','ucuk altin':'Uçuk Altın',haki:'Haki',bronz:'Bronz',platin:'Platin',antrasit:'Antrasit'};
const DEVICE=new Set(['Telefon','Tablet','Bilgisayar','Akıllı saat','Kulaklık','Hoparlör ve ses']);
/* İlk uyan kural geçerlidir, sıra önemlidir */
const CATRE=[
 ['Çanta',/notebook sleeve|eco( \w+)? sleeve/],
 ['Saat kordonu',/^(?=.*watch).*silikon kordon/],
 ['Monitör',/\bvg\d{3}\w*|\bxg\d{2}\w*/],
 ['Akıllı ev',/akilli ev sensor/],
 ['Şarj ve kablo',/3in1 sarj stand/],
 ['Hoparlör ve ses',/av alici sistemi/],
 ['Aksesuar',/carlinkit/],
 ['Bilgisayar donanımı',/powerline|usb bluetooth adaptor/],
 ['Hizmet ve yazılım',/siber servis|servis paketi|guvenligi .*paketi|garanti paketi|uzatilmis garanti|sigorta|kaspersky|microsoft 365|office 365|\boffice\b.*lisans|abonelik|antivirus|hediye karti/],
 /* Başka kategorinin sözcüğünü taşıyan, sık karışan ürünler */
 ['Aksesuar',/telefon (tutucu|tutacag|stand)|(arac|bisiklet|motosiklet|masa) .*tutucu/],
 ['Çanta',/\bcanta(si)?\b/],
 ['Bilgisayar',/^(?!.*(sogutucu|\bstand|kilif)).*(notebook$|laptop next|\brtx ?\d{4}|\brx ?\d{4}|geforce|\bryzen|intel (core|i\d)|\bcore (i\d|ultra)|\bi\d \d{4,5}[a-z]*\b|chip \d+ ?core cpu)/],
 ['Monitör',/studio display/],
 ['Bilgisayar donanımı',/^(?!.*(kamera|kordon)).*mercusys|\bdeco\b|\brouter|\bwi ?fi [67]\b.*(mbps|mesh)|usb hub|ethernet adapt|hizli sarj .*(hdmi|hub|rj45|kart yu)|hdmi .*hizli sarj|port adaptor hdmi|tv klavye|klavye .*mouse|bluetooth \d+ usb adaptor|sunum kumanda/],
 ['Aksesuar',/capraz aski|bilek askisi|(laptop|notebook|tablet) standi|temizleme kalemi|ucu cogaltici|duvar aski|hava pompasi|selfie/],
 ['Akıllı ev',/\bgovee\b|^(?!.*hoparlor).*gece lambasi|mama kab|mama kabi|nem olcer|sinek/],
 ['Süpürge ve temizlik',/robot su?purge|^karcher\b|(dikey|sarjli|kablosuz) (dikey )?supurge|temizleme basligi|zemin temizle|spot cleaner/],
 ['Şarj ve kablo',/akim koru/],
 ['İklimlendirme',/hava (sogutucu|serinletici|nemlendirici|temizleyici)|air purifier/],
 ['Kulaklık',/cocuk isitme|gurultu engelleme.*kulakli/],
 ['Kamera ve drone',/bebek kamera/],
 ['Oyun',/uzaktan kumandali .*araba|xbox .*sarj istasyonu/],
 ['Ütü',/\butu buharli/],
 ['İklimlendirme',/fanli/],
 ['Tablet kalemi ve klavye',/tablet ?telefon kalemi|flip folio/],
 ['Şarj ve kablo',/aircharger quattro|hdmi kablo|hdmi hdmi adaptor/],
 ['Hoparlör ve ses',/ses alici|tasinabilir hoparlor/],
 ['Hoparlör ve ses',/^(?!.*(kulaklik|earspeaker)).*(\bhoparlor(u)?\b.*\btws\b|\btws\b.*\bhoparlor|stormbox|xsound)|\bdji mic\b/],
 ['Akıllı saat',/watch (se|series|ultra|hermes).*(gps|kasa)|(akilli |cocuk )+saat(i)?(?!.*(kordon|kilif|koruyucu))/],
 ['Çanta',/\bcanta(si)?\b|\bvaliz\b|\bcase logic\b/],
 ['Saat kordonu',/kordon(?!lu)|watch band|akilli saat kayis/],
 ['Kılıf ve koruma',/kilif|kapak\b|ekran koruma|koruyucu|lens koruma|cam koruma|\bfolio\b|\bcase\b|tam koruma|kasa koruma|privacy|screen protector|cizilmeye|crystal shield|high definition|silikon .*(iphone|galaxy)|(iphone|galaxy|ipad).*(silikon|temperli|\btuf\b|aramid|smart cover|\bcover\b)|(magic|smart) keyboard folio/],
 ['Kulaklık',/kulaklik|kulakligi|airpods|\bbuds ?\d?\b|yastik kiti|\baeroclip|\btour one|blackshark|barracuda|\bkraken|kulak ustu|freebuds|earbuds|headphone|headset|freeclip|quietcomfort|arctis nova|\bopenfit\b|\bkulakustu|\bkulakici|\btws\b/],
 ['Şarj ve kablo',/power ?bank|sarj (aleti|cihazi|kablosu|adaptoru|istasyonu|standi|unitesi|kiti)|kablosuz sarj|hizli sarj|sarj aleti|arac sarji|\bcharger\b|solar panel|\badaptor(u)?\b|\bkablo(su)?\b|tasinabilir (sarj|guc)|\bgan\b|akim korumali|\bpriz\b|recharger|\bpil\b|magsafe (sarj|charger)|cakmaklik/],
 ['Yazıcı',/yazici|\btoner\b|kartus|murekkep|laserjet|ecotank|tarayici/],
 ['Projeksiyon',/projeksiyon|projektor|\bxgimi\b/],
 ['Monitör',/monitor/],
 ['Hoparlör ve ses',/hoparlor|soundbar|partybox|\bspeaker|ses sistemi|\bmikrofon(u)?\b|homepod|subwoofer|\bwoburn|\bstanmore|\bacton|\bradyo\b|pikap|parti kutusu|\bkaraoke|ses bombasi/],
 ['Oyun',/playstation|dualsense|\bxbox\b|nintendo|oyun (kolu|konsolu)|gamepad|\bps ?5\b|direksiyon|joy ?con|oyuncu (koltugu|masasi)|gaming controller|\bkonsol|gamestation|atari|kablosuz kontrol/],
 ['Tablet kalemi ve klavye',/\bpencil\b|tablet kalemi|kalem ucu|stylus|dokunmatik kalem|kapasitif kalem|m ?pencil|\bs ?pen\b|(ipad|tablet).*(klavye|keyboard)/],
 ['Bilgisayar',/macbook|(?!.*(sogutucu|standi|adaptor))(notebook|laptop|dizustu)|\bimac\b|mac mini|mac studio|vivobook|zenbook|thinkpad|ideapad|chromebook|omnibook|matebook|masaustu (bilgisayar|pc)|gaming pc|mini pc|\baio\b|desktop|all in one (pc|bilgisayar)|oyuncu bilgisayari|excalibur/],
 ['Tablet',/\bipad\b|tablet|galaxy tab|matepad|redmi pad|honor pad|xiaomi pad|idea tab|nxtpaper|e ?kitap|\bkobo\b|megapad|\bpad [zxhm]?\d/],
 ['Telefon',/akilli telefon|cep telefonu|tuslu telefon|\bcep tel|masaustu telefon|dect telefon|kablosuz telefon|telsiz telefon|iphone (\d|air|duo|se)|galaxy (s|a|m|z|xcover)\s?(\d|flip|fold)|\b(fold|flip) ?\d.*(5g|gb)|redmi (note|\d|a\d)|\bpoco\b|\bpura \d{2}|\breno ?\d/],
 ['Akıllı saat',/akilli (saat|bileklik|yuzuk)|\bwatch ?\d*\b|smart ?band|huawei band/],
 ['Kamera ve drone',/drone|kamera|fotograf|\bdji\b|gopro|gimbal|polaroid|instax|\blens\b|\bflas\b|\btripod/],
 ['Scooter ve bisiklet',/scooter|bisiklet|hoverboard/],
 ['Kişisel bakım',/\bsac\b|tiras|epila|dis (fircasi|arasi|bakim)|sonicare|\bipl\b|duzlestirici|masaj|airwrap|supersonic|sekillendir|\bcilt|\bagda|tansiyon|manikur|baskul|agiz dusu|bukle|\bmasa(si|li)\b.*(sac|mm)|\bmm\b.*masa|fircasi basli|clipper|\bfon\b|burun kil|sakal|(erkek|vucut) bakim|body groom|sleek curl|banyo tarti|vucut tarti/],
 ['Süpürge ve temizlik',/supurge|toz torbasi|islak kuru|paspas|winbot|cam silme|cam temizl|basincli|yikama makinesi(?!.*(kurutmali|camasir))|buharli temizl|hali yikama|vakum|dustbag|aquawash|hijyen istasyon|leke cikarma|\bmop\b|temizlik seti|\bkarcher\b|spotclean|\brobot (?!mutfak)/],
 ['Ütü',/\butu(su)?\b|buhar(li)? (kazan|duzelt)|kirisik|tuy toplayici|dikis makinesi/],
 ['İklimlendirme',/klima|vantilator|^(?!.*su isitici).*isitici|hava temizle|nemlendir|nem alma|\bbtu\b|\bsoba|kombi|radyator|termosifon|serinletici|konvektor|\bfan(i)?\b(?!li)/],
 ['Beyaz eşya',/buzdolabi|camasir|bulasik|kurutma makinesi|ankastre|derin dondurucu|davlumbaz|aspirator|\bfirin(i)?\b|\bocak\b|mikrodalga|sogutucu dolap|su sebili|\bdondurucu/],
 ['Mutfak',/buz makinesi|kopurtucu|su isitici|kahve(?!rengi)|espresso|blender|air ?fryer|fritoz|\bcay|kettle|su isitici|tost|izgara|mikser|mutfak|kiyma|ekmek|dograyici|tencere|dondurma|nespresso|narenciye|meyve|pisirici|waffle|yogurt|baharat|\bogutucu|semaver|stand mikser|su aritma|rondo|yumurta|misir|\btava|\bsut\b|barista|pisirme|tartisi|\bcafe\b/],
 ['Televizyon',/\btv\b|televizyon|ambilight|ekran.*(uhd|4k|qled|oled)|webos|tv box|\bvidaa/],
 ['Bilgisayar donanımı',/mouse|deathadder|basilisk|coklayici|hyperx alloy|\bfare(si)?\b|bilek destegi|klavye|keyboard|webcam|\bhub\b|\bssd\b|harddisk|\bhdd\b|\bdisk\b|bellek|hafiza karti|micro ?sd|router|modem|access point|\bmesh\b|mbps|menzil|ethernet|\bswitch\b|ekran karti|anakart|islemci|sogutucu|\bddr\d|usb|dock|deco|sunum/],
 ['Akıllı ev',/ampul|\bgovee\b|led serit|sensor|kapi zili|akilli (ev|kilit|priz)|aydinlatma|\blamba|\bisik|kedi|kopek|\bpet/],
 ['Aksesuar',/uydu alici|tutucu|\bstand\b|standi|\baski|selfie|airtag|takip cihazi|temizleme|kumanda|aparat|donusturucu|kripto|ledger|kalem|yuzuk|magnetik|manyetik|magsafe|magnet/]];
const CATMAP=[['Aksesuar',/aksesuar|accessor/],['Telefon',/telefon|\bgsm\b|smartphone/],['Tablet',/tablet/],['Bilgisayar',/bilgisayar|notebook|laptop|\bpc\b|macbook/],['Akıllı saat',/saat|watch|bileklik/],['Kulaklık',/kulaklik|headphone/],['Televizyon',/televizyon|\btv\b/],['Süpürge ve temizlik',/supurge/],['Beyaz eşya',/beyaz esya/]];
/* Türkçe harfleri düşmüş yazımları düzeltir */
const WORDS=Object.fromEntries('Akıllı Kılıf Kılıfı Kulaklık Kulaklığı Özellikli Şarj Şarjlı Hoparlör Hoparlörü Süpürge Makinesi Şeffaf Dayanıklı Koruyucu Taşınabilir Saç Cihazı Yeşil Gümüş Çocuk İçin Kulak İçi Üstü Hızlı Araç İzi Bırakmayan Kablosu Çantası Gürültü Engelleme Islak Uzay Grisi Açık Buzdolabı Kırmızı Sırt Logolu Koyu Altın Düzleştirici Yazı Yıldız Siyahı Buharlı Çamaşır İstasyonlu Yarısı Yeşili Adaptörü Adaptör Şekillendirici Bakım Işıklı Otomatik Cüzdan Cüzdanı Işığı Çok Çöp Çift Dış Karşı Askı Kum Taşlı Çizilmeye Çapraz Donanım Başlıklı Dahili Katlanabilir Yedek Tam Aktif Çoklu Oynatma İnce Bulaşık Alıcılı Fırçası Büyük Güvenlik Süresi Dönebilen Masaüstü Türk Yazıcı Sınıfı Tipi Gerçek Geçirmez Naturel Kazanlı Fotoğraf Tıraş Çay Klavyeli Göstergeli Yüzüklü Çelik Düğmeli Güç Ütü Isıtıcı Kiti Moru Mavisi Beyazı Pembesi Beji Lisanslı Kablolu Kablosuz Mikrofonlu Sertleştirilmiş Kahvesi Rengi Dokunmatik Bisiklet Fırın Tuşlu Işık Kapağı Tutacağı Klavye Yıkama Kurutma Kapasiteli Çekirdek Öğütücü Doğrayıcı Izgara Yoğurt Vantilatör Oyuncu Oyun Konsolu Koltuğu Projeksiyon Televizyon Fonksiyonlu Karıştırıcı Pişirici Kalemi Ekranlı Çekici Dikey Söğütme Soğutma Soğutucu Işıklı Manyetik Kutusu Yatağı Köpek Kedi Yağ Havası Eğitim Hafıza Kartı Bellek Dönüştürücü Çıkışlı Girişli Değiştirilebilir Dijital Göz Ağız Duşu Erkek Kadın Tarağı Epilatör Epilasyon Takımı Uçuk Titanyum Alüminyum Kasa Çöl Doğal Çoklayıcı Tasarımlı Desenli Halı Paspaslı Hazneli Torbasız Kompakt Sessiz Yüksek Düşük Basınçlı Şifreleme Hizmet Paketi Güvenliği Kamerası Görüntü Görüşü Yüz Tanıma Algılama Takibi Desteği Çalışan Bataryalı Kullanım Kullanımlı Kullanıcı Tasması Çeşmesi Maşası Kumandalı Tasarım İkili Solüsyonu Isıtıcısı Süt Köpürtücü Tanklı Püskürtmeli Mürekkep Kurutmalı Yazılımlı Duvarlı Şekillendirme Vantilatörü Yıl Jeneratörlü Altı Katlanır Isı Çekilebilir Monitör Dışı Yağsız Fritöz Ölçer Tartı Baskül Dolabı Boğaz Büyütücü Yazılım Köşe Lambası Pompası Destekli Uyumlu Dönen Döner Kapaklı Gözlük Gözlüğü Uçlu Ucu Kabı Tabanlı Telefonu Saati Kapasitif Yönlü Tuşu Taşıma Kılıfları Sensörlü Bağlantı Bağlantılı İtalyan Sıcak Soğuk Hafif Ağırlık Metre'.split(' ').map(w=>[fold(w),w]));
const UPPER=new Set('tv uhd led qled oled usb ssd hdd ram gps rgb anc enc tws hdmi ips gpu cpu rtx gtx btu fhd qhd hd lte tpu xdr ipl lcd ac dc pd qc nfc amd ii iii iv hdr abs pc se fe gt cx ddr mfi wd ps5 psu nvme poe sm ml xl xxl'.split(' '));
const CASE={iphone:'iPhone',ipad:'iPad',imac:'iMac',macbook:'MacBook',airpods:'AirPods',mini:'mini',matepad:'MatePad',macos:'macOS',webos:'webOS',mah:'mAh',magsafe:'MagSafe',gan:'GaN',playstation:'PlayStation',wifi:'WiFi',icin:'için',ve:'ve',ile:'ile',inch:'inç',inc:'inç',gb:'GB',tb:'TB',mm:'mm',cm:'cm',hz:'Hz',kg:'kg',lt:'lt',litre:'litre',freebuds:'FreeBuds',freeclip:'FreeClip',powerbank:'Powerbank',homepod:'HomePod',airtag:'AirTag',imessage:'iMessage'};
const word=w=>{const f=fold(w);return CASE[f]||(UPPER.has(f)?w.toUpperCase():/^\d+(gb|tb)$/.test(f)?f.replace(/(gb|tb)/,x=>' '+x.toUpperCase()):/^\d+(mm|cm|hz|kg|w|mah|lt|k|v|m)$/.test(f)?(/w$|k$|v$/.test(f)?f.toUpperCase():f.replace('mah',' mAh').replace('hz',' Hz')):/^[a-z]{4,}\d{1,2}$/i.test(w)?w[0].toUpperCase()+w.slice(1).toLowerCase():/\d/.test(w)?w.toUpperCase():WORDS[f]||(w.length<2?w.toUpperCase():w[0].toLocaleUpperCase(/[a-z]/i.test(w[0])?'en':'tr')+(/[ÇĞİÖŞÜ]/.test(w)?w.slice(1).toLocaleLowerCase('tr'):w.slice(1).toLowerCase())))};
/* Baştan sona büyük ya da küçük harfle yazılmış adı düzgün yazar */
const flat=s=>{const r=s.slice(1);return r===r.toLowerCase()||s===s.toUpperCase()};
const title=s=>{s=clean(s);return s&&flat(s)?s.split(' ').map(word).join(' ').replace(/Dış (?=Fırça|Macun|Ara|Bakım)/g,'Diş '):s};
function context(items){
  const brands=new Map([...BRANDS.map(b=>[fold(b),b]),...Object.entries(ALIAS)]),colors=new Map(Object.entries(COLORS)),models=new Map(),cats=new Map();
  for(const{p}of items){if(p[1]!=='Diğer'&&!ALIAS[fold(p[1])])brands.set(fold(p[1]),p[1]);cats.set(fold(p[0]),p[0]);if(p[4]&&!p[4].includes('/')&&p[4].length<30)colors.set(fold(p[4]),p[4]);models.set(fold(p[1])+'|'+fold(p[2]).replace(/[^a-z0-9+]/g,''),p[2])}
  const alt=m=>new RegExp('\\b('+[...m.keys()].filter(Boolean).sort((a,b)=>b.length-a.length).map(reEsc).join('|')+')(?![a-z0-9])','g');
  return{brands,colors,models,cats,bre:alt(brands),cre:alt(colors)}}
const catName=(v,ctx)=>{const f=fold(clean(v));if(!f)return'';return ctx.cats.get(f)||(CATRE.find(x=>fold(x[0])===f)||[])[0]||(f==='diger'?'Diğer':'')||(CATMAP.find(x=>x[1].test(f))||[])[0]||title(clean(v))};
const DEV=/\b(iphone (?:air|duo|se|x[rs]?|\d{1,2} ?e?)(?: (?:pro max|pro|plus|mini|max))?|(?:galaxy )?(?:s|a|m)\d{2} ?(?:ultra|plus|fe|\+)?(?= |$)|galaxy (?:z )?(?:fold|flip) ?\d(?: ultra| fe)?|(?:z )?(?:fold|flip) ?\d(?: ultra| fe)?|ipad(?: (?:pro|air|mini|a16|m\d))*(?: \d{1,2}(?:\.\d)?(?: inch| inc)?)?|galaxy tab (?:s|a)\d{1,2}(?: (?:fe|ultra|plus|lite))?|airpods(?: (?:pro|max))?(?: \d)?|macbook(?: (?:pro|air|neo))?(?: \d{2})?|(?:apple |galaxy )?watch(?: (?:ultra|series|se))?(?: \d{1,2})?|redmi(?: note)? \d{1,2}(?: pro)?\+?|(?:huawei )?pura \d{2}\w*(?: pro)?)(?![a-z0-9])/;
const devName=f=>{let d=clean(f).replace(/^apple /,'').replace(/ inc[h]?$/,'');if(/^(s|a|m)\d/.test(d))d='galaxy '+d;d=d.replace(/(\d) ?e$/,'$1e').replace(/^(z )?(fold|flip)/,'galaxy $2').replace('galaxy z ','galaxy ');return d.split(' ').map(w=>/^\d+e$/.test(w)?w:word(w)).join(' ')};
const COMPOUND=/\b([a-z]+) (siyahi|mavisi|yesili|grisi|moru|pembesi|beyazi|beji|sarisi|kahvesi|turuncusu|gumusu|altini|kirmizisi|rengi)(?![a-z0-9])/g;
const parts=/\b(?:m[a-z0-9]{3,5}(?:tu|tr|ze|ee|zm)\/?a|sm[- ][a-z]\d{3}[a-z]?|bsm[- ]x\d{3})\b/g;
function split(text,ctx,hint={}){
  let t=clean(text).replace(/_/g,'/'),f=fold(t);const cut=(i,n)=>{t=t.slice(0,i)+' '.repeat(n)+t.slice(i+n);f=f.slice(0,i)+' '.repeat(n)+f.slice(i+n)};
  let cat=hint.cat||(CATRE.find(x=>x[1].test(f))||[])[0]||'';
  /* "8256gb", "161tb", "4gb64gb" gibi bitişmiş yazımları aç */
  if(!cat||cat==='Telefon'||cat==='Tablet'){t=t.replace(/(\d ?gb?)(?=\d{2,3} ?gb)/gi,'$1 ').replace(/\b([a-z]\d{2})(4|6|8|12)gb/i,'$1 $2GB').replace(/([a-z])(4|6|8|12|16)(128|256|512)(?=gb)/gi,'$1 $2/$3').replace(/\b(3|4|6|8|12|16|24)(64|128|256|512)(?= ?gb?\b| |$)/gi,'$1/$2').replace(/\b(6|8|12|16|24)(1|2)(?= ?tb)/gi,'$1/$2');f=fold(t)}
  let brand=hint.brand||'';const bm=[...f.matchAll(ctx.bre)][0],first=(f.match(/^[a-z]{2,}(?= )/)||[''])[0];
  if(bm&&(!brand||ctx.brands.get(bm[1])===brand)&&(bm.index===0||brand||!first||STOP.test(first))){brand=ctx.brands.get(bm[1]);cut(bm.index,bm[1].length)}
  if(!brand){const known=/\b(iphone|ipad|macbook|airpods|imac)/.test(first)?'Apple':/^galaxy/.test(first)?'Samsung':/^(redmi|poco)/.test(first)?'Xiaomi':'';
    if(known)brand=known;else if(first&&!STOP.test(first)&&f.split(' ').length>1){brand=title(first);cut(0,first.length)}
    else brand=/iphone|ipad|macbook|airpods|imac/.test(f)&&!['Kılıf ve koruma','Şarj ve kablo','Aksesuar'].includes(cat)?'Apple':/xbox/.test(f)?'Microsoft':/playstation/.test(f)?'Sony':'Diğer'}
  const rest=()=>title(clean(t).replace(/^[\s\-–,.\/+|]+|[\s\-–,.\/|]+$/g,'').replace(/ - (?=$| )/g,' '))||clean(text);
  if((cat==='Telefon'||cat==='Tablet')&&/^(Zore|Skinarma|Pitaka|Youngkit|Benks|Wiwu|Guess|Celly|Lenyes|Preo|Lamy|Vivanco)$/.test(brand))cat='Kılıf ve koruma';
  if(cat==='Kılıf ve koruma'){const d=f.match(DEV);return{cat,brand,model:d?devName(d[1]):'Diğer modeller',s:'',c:rest()}}
  let s=hint.s||'',m;
  if(cat==='Televizyon'){if(m=f.match(/(?:^| )(\d{2,3}) \d{2,3} ekran\b/)||f.match(/(?:^| )(\d{2,3}) ?(?:"|''|inch|inc)(?![a-z])(?: ?\/? ?\d{2,3} ?(?:cm|ekran))?/)){s=s||m[1]+' inç';cut(m.index,m[0].length)}return{cat,brand,model:rest(),s,c:''}}
  if(cat&&!DEVICE.has(cat))return{cat,brand,model:rest(),s:'',c:''};
  for(const x of[...f.matchAll(parts)])cut(x.index,x[0].length);
  if(cat==='Akıllı saat'){
    if(brand==='Apple'&&(m=f.match(/watch .*?gps(?: ?\+? ?cellular)?(?= )/))){const w=f.match(/\b(\d{2}) ?mm\b/),cell=/cellular/.test(m[0]);const body=clean(t.slice(w?w.index+w[0].length:m.index+m[0].length));
      return{cat,brand,model:title(m[0].replace(/ gps.*/,''))+(cell?' GPS + Cellular':' GPS'),s:w?w[1]+' mm':'',c:title(body).replace(/Natural/g,'Natürel').replace(/Titanium/g,'Titanyum').replace(/Aluminium/g,'Alüminyum').replace(/^Silver/,'Gümüş').replace(/ Kasa (ve )?/i,' / ').replace(/ - ?/g,' ').replace(/ S ?M$/i,' S/M').replace(/ M ?L$/i,' M/L')}}
    if(m=f.match(/\b(\d{2}) ?mm\b/)){s=s||m[1]+' mm';cut(m.index,m[0].length)}}
  else if(cat==='Bilgisayar'){
    t=t.replace(/(\d[a-z])(\d{1,2}gb)/i,'$1 $2');f=fold(t);const cpu=f.match(/(\d+)[ -]?core cpu/),gpu=f.match(/(\d+)[ -]?core gpu/);
    if(m=f.match(/\b(\d{1,3}) ?gb?(?: ?(?:ram|(?:lp)?ddr\dx?))* ?[\/+,]? ?(\d{3}|[1248]) ?(gb|tb)\b/)){s=s||`${m[1]} GB / ${m[2]} ${m[3].toUpperCase()}`;cut(m.index,m[0].length)}
    const mb=f.match(/macbook (air|neo|pro)/),sz=f.match(/\b(1[3-6])(?:[ .]?\d)?[ -]inch/),ch=f.match(/\b(m\d(?: (?:pro|max))?|a18 pro)(?= chip)/)||f.match(/\b(m\d(?: (?:pro|max))?|a18 pro)\b/);
    if(mb&&sz&&ch){let c='';for(const x of f.matchAll(ctx.cre))c=ctx.colors.get(x[1]);return{cat,brand:'Apple',model:`MacBook ${title(mb[1])} ${sz[1]} ${title(ch[1]).replace(/^m/,'M')}${/proled/.test(f)?' PROLED':''}`,s:s&&cpu&&gpu?`${s} (${cpu[1]}C CPU ${gpu[1]}C GPU)`:s,c:hint.c||c}}}
  else if(cat!=='Kulaklık'&&cat!=='Hoparlör ve ses'&&(m=f.match(/\b(?:(?:3|4|6|8|12|16|24) ?(?:gb?(?: ?ram)? ?[\/+]? ?|[\/+] ?)(?:(64|128|256|512) ?(?:gb|g)?|(1|2) ?tb)|(?:(32|64|128|256|512) ?(?:gb|g)|(1|2) ?tb))(?![a-z0-9])(?: gb\b)?/))){const g=m[1]||m[3];s=s||(g?g+' GB':(m[2]||m[4])+' TB');cut(m.index,m[0].length)}
  let c=hint.c||'';const cp=[...f.matchAll(COMPOUND)].filter(x=>!/^(ve|ile|uzay|renk)$/.test(x[1])||ctx.colors.has(x[0])).at?.(-1),cs=[...f.matchAll(ctx.cre)],x=cs[cs.length-1];
  if(cp&&(!x||(x.index>=cp.index&&x.index<cp.index+cp[0].length))&&!ctx.colors.has(cp[0])){if(!c)c=title(cp[0].toLowerCase());cut(cp.index,cp[0].length)}
  else if(x&&(!c||ctx.colors.get(x[1])===c||fold(c)===x[1])){c=c||ctx.colors.get(x[1]);cut(x.index,x[1].length)}
  for(const re of[/akilli (cep )?telefon(u)?|cep telefonu|cep tel\.?|akilli saat|\btablet\b|\bnotebook\b|bluetooth(?: ?v?[56][. ]?\d)?\b|\bkulaklik\b|kablosuz/g,/\(?[a-z]* ?turkiye garantili\)?|distributor garantili|\bram\b|\bssd\b/g])for(const y of[...f.matchAll(re)])cut(y.index,y[0].length);
  const ip=f.match(/ipad (?:(m\d) )?air(?: (m\d))?/),is=f.match(/\b(11|13) ?-?inch/);
  const pad=brand==='Apple'&&cat==='Tablet'&&/ipad/.test(f)&&(/ipad pro/.test(f)?`iPad Pro ${(f.match(/\b(1[123])(?= ?-?inch)/)||['',''])[1]} inç${/cellular/.test(f)?' Cellular':''}${/nano/.test(f)?' Nano-texture cam':' Standart cam'}`:/ipad.*\ba16\b/.test(f)?'iPad A16'+(/cellular/.test(f)?' Cellular':''):/ipad mini/.test(f)?`iPad mini${/cellular/.test(f)?' Cellular':''}${/nano/.test(f)?' Nano-texture cam':/standart|standard/.test(f)?' Standart cam':' 8.3 inç (önceki model)'}`:'');
  let model=pad?pad.replace('  ',' '):ip&&is?`iPad Air ${(ip[1]||ip[2]||'').toUpperCase()} ${is[1]} inç${/cellular/.test(f)?' Cellular':''}`.replace('  ',' '):clean(t).replace(/^[\s\-–,.\/+|]+|[\s\-–,.\/|]+$/g,'').replace(/ - (?=$| )/g,' ');
  if(brand==='Apple'&&/airpods/.test(f)&&!/max/.test(f)&&!c)c='Beyaz';
  if(!model)return{cat:cat||'Diğer',brand,model:clean(text),s:'',c:''};
  model=ctx.models.get(fold(brand)+'|'+fold(model).replace(/[^a-z0-9+]/g,''))||title(model);
  if(!cat){const phone=/^\d+ (GB|TB)$/.test(s)&&/5g|4g|lte/.test(f)&&/^(samsung|xiaomi|oppo|honor|huawei|vivo|tecno|general mobile|realme|infinix)$/.test(fold(brand));if(!phone)return{cat:'Diğer',brand,model:title(clean(brand==='Diğer'?text:fold(clean(text)).startsWith(fold(brand))?clean(text).slice(brand.length):text)),s:'',c:''};return{cat:'Telefon',brand,model,s,c}}
  return{cat,brand,model,s,c}}

const normS=v=>{const t=clean(v),m=t.match(/^(\d+)\s*(gb|tb|mm)?$/i);if(!m)return t;const u=m[2]?m[2].toLowerCase():'';return m[1]+' '+(u==='mm'?'mm':u==='tb'?'TB':!u&&+m[1]<=4?'TB':'GB')};
function build(rows,head,map,items){
  const ctx=context(items),list=[],bad=[],seen=new Map();const get=(r,k)=>map[k]===undefined?'':r[map[k]];
  rows.forEach((r,i)=>{if(i<=head||!r.some(c=>clean(c)!==''))return;const n=i+1,raw=get(r,'kod'),sap=code(raw),name=clean(get(r,'desc'))||clean([get(r,'brand'),get(r,'model')].join(' '));
    if(!sap){if(name)bad.push({row:n,why:'SAP kodu boş',name});return}
    if(!okCode(sap)){bad.push({row:n,why:/e\+?\d+$/i.test(sap)?'Excel kodu kısaltmış, sütunu Metin yap':'SAP kodu anlaşılmadı: '+sap.slice(0,30),name});return}
    if(!name){bad.push({row:n,why:'ürün adı boş',name:sap});return}
    const hint={cat:catName(get(r,'cat'),ctx),brand:'',s:normS(get(r,'s')),c:clean(get(r,'c'))};const b=clean(get(r,'brand'));hint.brand=b?ctx.brands.get(fold(b))||title(b):'';hint.c=hint.c?ctx.colors.get(fold(hint.c))||title(hint.c):'';
    const mod=clean(get(r,'model')),full=!!mod&&(map.s!==undefined||map.c!==undefined);let x;
    if(full){const g=split([b,mod].join(' '),ctx,hint);const br=hint.brand||g.brand;x={cat:hint.cat||g.cat,brand:br,model:ctx.models.get(fold(br)+'|'+fold(mod).replace(/[^a-z0-9+]/g,''))||title(mod),s:hint.s||(map.s===undefined?g.s:''),c:hint.c||(map.c===undefined?g.c:'')}}
    else x=split(name,ctx,hint);
    /* Teknosa'nın iki ayrı adla yazdığı telefonlar */
    if(x.cat==='Telefon'&&/^fold ?7$/i.test(x.model))x.model='Fold7 5G';
    if(/^tcl$/i.test(x.brand)&&/^alcatel /i.test(x.model)){x.brand='Alcatel';x.model=x.model.slice(8)}
    /* Soundcore, Anker'in markası */
    if(/^soundcore$/i.test(x.brand)){x.brand='Anker';x.model=/^liberty 5 tws/i.test(x.model)?'Soundcore Liberty 5 TWS A3957':/^aeroclip/i.test(x.model)?'Soundcore Aeroclip Ows A3388':'Soundcore '+x.model}
    const it={p:[x.cat,x.brand,x.model,x.s,x.c],sap,row:n,full,name};if(!full||(map.desc!==undefined&&name))it.d=name;
    const o=seen.get(sap);if(o){if(key(o.p)!==key(it.p))bad.push({row:n,why:`${sap} kodu ${o.row}. satırda başka bir üründe`,name});return}
    seen.set(sap,it);list.push(it)});
  return{list,bad}}

function diff(items,list,drop){
  const byCode=new Map(items.map(i=>[i.sap,i])),inX=new Set(list.map(x=>x.sap)),byKey=new Map();for(const i of items){const k=key(i.p);byKey.has(k)?byKey.get(k).push(i):byKey.set(k,[i])}
  const add=[],chg=[],ren=[],same=[],out=new Set(),put=[];
  const strip=x=>x.d?{p:x.p,sap:x.sap,d:x.d}:{p:x.p,sap:x.sap};
  for(const x of list){const o=byCode.get(x.sap);
    if(o){if(x.full&&key(o.p)!==key(x.p)){ren.push({old:o,now:x});out.add(o);put.push(strip(x))}else same.push(o);continue}
    const old=(byKey.get(key(x.p))||[]).find(i=>!inX.has(i.sap)&&!out.has(i));
    if(old){chg.push({old,now:x});out.add(old);put.push(strip(x))}else{add.push(x);put.push(strip(x))}}
  const gone=items.filter(i=>!inX.has(i.sap)&&!out.has(i));
  return{add,chg,ren,same,gone,next:[...items.filter(i=>!out.has(i)&&!(drop&&gone.includes(i))),...put]}}
return{read,guess,build,diff,split,context,fold,code}})();
if(typeof module!=='undefined')module.exports=SapExcel;
