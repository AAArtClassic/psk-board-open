const mode='pskboard-area-v1';
const guid=/^(?:[a-f\d]{32}|[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12})$/i;
function validGuid(value){return typeof value==='string'&&guid.test(value)&&!/^0+$/.test(value.replaceAll('-',''));}
export function parseShareFragment(fragment){
 if(typeof fragment!=='string'||fragment.length>1500)throw Error('Ссылка на область повреждена');
 const parts=fragment.replace(/^#/,'').split('/');
 if(parts.length!==3||parts[0]!==mode||!validGuid(parts[1])||!/^[A-Za-z\d_-]{1,1024}$/.test(parts[2]))throw Error('Ссылка на область повреждена');
 const [_,board,token]=parts;
 let data;
 try{
  let encoded=token.replaceAll('-','+').replaceAll('_','/');encoded+='='.repeat((4-encoded.length%4)%4);
  const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
  data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
 }catch{throw Error('Ссылка на область повреждена');}
 if(!data||!validGuid(data.database)||['x','y','width','height'].some(k=>!Number.isFinite(data[k])||Math.abs(data[k])>1e12)||data.width<1e-6||data.height<1e-6)throw Error('Ссылка на область повреждена');
 const nativeUrl='piloturi://navigate?id='+board+'&mode='+mode+'&nodeid='+token;
 return {board,token,nativeUrl,openUrl:nativeUrl.replace('piloturi:','pskboard:')};
}
