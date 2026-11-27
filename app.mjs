import {parseShareFragment} from './area-link.mjs';
const $=id=>document.getElementById(id);
function update(){
 const open=$('openPilot');open.hidden=true;open.removeAttribute('href');
 for(const id of ['requirements','copyLink','help','launchHint','manualCopy'])$(id).hidden=true;
 $('copyStatus').textContent='';
 if(!location.hash){$('title').textContent='Откройте ссылку с доски';$('description').textContent='В Pilot выберите область доски и скопируйте ссылку. Её можно отправить в чат или мессенджер.';return;}
 try{
  const link=parseShareFragment(location.hash);
  $('title').textContent='Вам отправили область доски';
  $('description').textContent='Откройте Pilot-BIM, чтобы посмотреть выбранный участок. Доска появится с нужным масштабом.';
  open.href=link.nativeUrl;open.hidden=false;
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
