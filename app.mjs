import {parseShareFragment} from './area-link.mjs?v=1.4.46';
const $=id=>document.getElementById(id);
if(!$('standardPilot')){const a=document.createElement('a');a.id='standardPilot';a.className='secondary';a.hidden=true;a.textContent='Открыть стандартным способом';$('copyLink').after(a);}
function update(){
 const open=$('openPilot');open.hidden=true;open.removeAttribute('href');$('standardPilot').removeAttribute('href');
 for(const id of ['requirements','copyLink','help','launchHint','manualCopy','standardPilot'])$(id).hidden=true;
 $('copyStatus').textContent='';
 if(!location.hash){$('title').textContent='Откройте ссылку с доски';$('description').textContent='В Pilot выберите область доски и скопируйте ссылку. Её можно отправить в чат или мессенджер.';return;}
 try{
  const link=parseShareFragment(location.hash);
  $('title').textContent='Вам отправили область доски';
  $('description').textContent='Откройте выбранный участок в вашем Pilot. Если запущены оба клиента, можно выбрать нужный.';
  open.href=link.openUrl||link.nativeUrl.replace('piloturi:','pskboard:');open.hidden=false;$('standardPilot').href=link.nativeUrl;$('standardPilot').hidden=false;
  for(const id of ['requirements','copyLink','help'])$(id).hidden=false;
 }catch{
  $('title').textContent='Не удалось прочитать ссылку';
  $('description').textContent='Попросите отправителя заново скопировать область доски в Pilot и прислать полную ссылку.';
 }
}
$('openPilot').addEventListener('click',()=>{$('launchHint').hidden=false;});
$('copyLink').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(location.href);$('copyStatus').textContent='Ссылка скопирована';}
 catch{const input=$('manualCopy');input.value=location.href;input.hidden=false;input.focus();input.select();$('copyStatus').textContent='Скопируйте выделенную ссылку';}
});
window.addEventListener('hashchange',update);update();
