/* Excel dosyasını ayrı bir işçide okur. Sayfanın şifresine, listesine ve belleğine erişemez. */
importScripts('xlsx.full.min.js');
onmessage=e=>{
  try{
    const {buf,csv}=e.data;let wb;
    if(csv){let t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(buf)}catch{t=new TextDecoder('windows-1254').decode(buf)}wb=XLSX.read(t,{type:'string',raw:true})}
    else wb=XLSX.read(buf,{type:'array',cellFormula:false,cellHTML:false,cellStyles:false});
    const sheets=wb.SheetNames.map(name=>{const ws=wb.Sheets[name];if(!ws||!ws['!ref'])return{name,rows:[]};
      const r=XLSX.utils.decode_range(ws['!ref']);r.s.r=0;r.s.c=0;r.e.r=Math.min(r.e.r,60000);r.e.c=Math.min(r.e.c,60);
      return{name,rows:XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:'',blankrows:true,range:r}).map(a=>a.map(x=>x instanceof Date?x.toISOString().slice(0,10):typeof x==='number'?x:String(x??'')))}});
    postMessage({sheets});
  }catch(x){postMessage({error:String(x&&x.message||x)})}
};
