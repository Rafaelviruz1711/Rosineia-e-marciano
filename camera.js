const $=id=>document.getElementById(id),v=$('video'),c=$('photo'),ctx=c.getContext('2d'),frame=$('frame');const preview=$('preview'),pc=preview.getContext('2d');let raf=0,zoom=1,panX=0,panY=0,drag=null;const stage=document.querySelector('.stage'),zoomControls=$('zoomControls'),range=$('zoomRange');function setZoom(n){zoom=Math.max(1,Math.min(4,n));if(zoom===1){panX=0;panY=0;}range.value=zoom;$('zoomValue').textContent=zoom.toFixed(1)+'x';document.querySelectorAll('[data-zoom]').forEach(b=>b.setAttribute('aria-pressed',String(Math.abs(zoom-Number(b.dataset.zoom))<.05)));}range.oninput=()=>setZoom(Number(range.value));document.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>setZoom(Number(b.dataset.zoom)));let pinch=null;const distance=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);stage.addEventListener('touchstart',e=>{if(stream&&e.touches.length===2){e.preventDefault();drag=null;pinch={distance:distance(e.touches),zoom};}},{passive:false});stage.addEventListener('touchmove',e=>{if(stream&&pinch&&e.touches.length===2){e.preventDefault();if(pinch.distance>0)setZoom(pinch.zoom*distance(e.touches)/pinch.distance);}},{passive:false});for(const event of ['touchend','touchcancel'])stage.addEventListener(event,()=>{pinch=null;});stage.addEventListener('pointerdown',e=>{if(!stream||zoom<=1||!e.isPrimary)return;drag={x:e.clientX,y:e.clientY,px:panX,py:panY};});stage.addEventListener('pointermove',e=>{if(!drag||pinch||!e.isPrimary)return;const r=stage.getBoundingClientRect();panX=drag.px+(e.clientX-drag.x)*preview.width/r.width;panY=drag.py+(e.clientY-drag.y)*preview.height/r.height;});for(const ev of ['pointerup','pointercancel','pointerleave'])stage.addEventListener(ev,()=>drag=null);function renderPreview(){if(!stream)return;if(v.videoWidth){paint(pc,preview,v,v.videoWidth,v.videoHeight,facing==='user');}raf=requestAnimationFrame(renderPreview);}let stream=null,facing='user',busy=false,blob=null,session=0;const status=t=>$('status').textContent=t;function stop(){zoomControls.hidden=true;stage.classList.remove("zoom-active");pinch=null;cancelAnimationFrame(raf);preview.hidden=true;if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;v.srcObject=null;}function live(){zoomControls.hidden=!stream;stage.classList.toggle("zoom-active",!!stream);c.hidden=true;$('result').hidden=true;$('socialNote').hidden=true;$('live').hidden=false;$('hint').hidden=!!stream;v.hidden=!stream;$('snap').hidden=!stream;$('flip').hidden=!stream;$('start').hidden=!!stream;blob=null;$('orientation').disabled=false;}async function camera(){if(busy)return;busy=true;const token=++session;stop();setZoom(1);live();status('Solicitando acesso à câmera…');try{if(!navigator.mediaDevices?.getUserMedia)throw Error('HTTPS necessário');const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:facing},width:{ideal:1920},height:{ideal:1080}}});if(token!==session){s.getTracks().forEach(t=>t.stop());return;}stream=s;v.srcObject=s;v.style.transform=facing==='user'?'scaleX(-1)':'';await v.play();live();preview.hidden=false;renderPreview();status('');}catch(e){stop();live();status('Não foi possível abrir a câmera. Verifique a permissão, use HTTPS ou escolha uma foto da galeria.');}finally{busy=false;void syncOrientation();}}function paint(ctx,c,src,w,h,mirror){const scale=Math.max(c.width/w,c.height/h)*(src===v?zoom:1),dw=w*scale,dh=h*scale;ctx.fillStyle='#000';ctx.fillRect(0,0,c.width,c.height);ctx.save();if(mirror){ctx.translate(c.width,0);ctx.scale(-1,1);}const mx=Math.max(0,(dw-c.width)/2),my=Math.max(0,(dh-c.height)/2);const x=src===v?Math.max(-mx,Math.min(mx,panX)):0,y=src===v?Math.max(-my,Math.min(my,panY)):0;if(src===v){panX=x;panY=y;}ctx.drawImage(src,(c.width-dw)/2+(mirror?-x:x),(c.height-dh)/2+y,dw,dh);ctx.restore();if(activeFrame.complete&&activeFrame.naturalWidth)ctx.drawImage(activeFrame,0,0,c.width,c.height);}function draw(src,w,h,mirror){paint(ctx,c,src,w,h,mirror);}async function finish(src,w,h,mirror){if(!activeFrame.complete||!activeFrame.naturalWidth)throw Error('Moldura indisponível');draw(src,w,h,mirror);blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.95));if(!blob)throw Error('Falha ao criar foto');stop();v.hidden=true;c.hidden=false;$('hint').hidden=true;$('live').hidden=true;$('result').hidden=false;$('orientation').disabled=true;$('socialNote').hidden=false;status('Foto pronta! Salve ou compartilhe.');}const wait=ms=>new Promise(r=>setTimeout(r,ms));function enter(){ document.body.classList.add('camera-workspace');$('welcome').hidden=true;$('workspace').hidden=false;} $('enter').onclick=()=>{enter();camera();};$('enterGallery').onclick=()=>{enter();$('file').click();};$('center').onclick=()=>{panX=panY=0;};$('expand').onclick=()=>{const on=document.body.classList.toggle('expanded');$('expand').textContent=on?'Visualização normal':'Ampliar visualização';};$('start').onclick=camera;$('flip').onclick=()=>{if(busy)return;facing=facing==='user'?'environment':'user';camera();};$('snap').onclick=async()=>{if(busy||!stream)return;busy=true;try{for(let n=Number($('timer').value);n>0;n--){$('count').textContent=n;await wait(1000);}$('count').textContent='';if(!v.videoWidth)throw Error();const fl=$('flash');fl.classList.remove('fire');void fl.offsetWidth;fl.classList.add('fire');await finish(v,v.videoWidth,v.videoHeight,facing==='user');}catch(e){status('Não foi possível tirar a foto. Tente novamente.');}finally{busy=false;void syncOrientation();}};$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f||busy)return;busy=true;const url=URL.createObjectURL(f);try{const im=new Image();im.src=url;await im.decode();await finish(im,im.naturalWidth,im.naturalHeight,false);}catch(e){status('Não foi possível abrir essa imagem. Tente uma foto JPG ou PNG.');}finally{URL.revokeObjectURL(url);busy=false;void syncOrientation();}};function save(){if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Casamento-Foto-'+Date.now()+'.jpg';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}$('save').onclick=save;$('share').onclick=async()=>{if(!blob)return;const f=new File([blob],'Casamento-Foto.jpg',{type:'image/jpeg'});try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});}else{save();status('Foto salva. Abra o Instagram e selecione a imagem na galeria.');}}catch(e){if(e.name!=='AbortError')status('Compartilhamento indisponível. Use Salvar foto.');}};$('again').onclick=()=>{setZoom(1);live();status('Escolha a câmera ou a galeria.');void syncOrientation();};window.addEventListener('pagehide',()=>{session++;stop();});frame.onerror=()=>status('Erro ao carregar a moldura. Recarregue a página.');

const orientation = $('orientation');
const landscapeViewport = window.matchMedia('(orientation: landscape)');
let orientationMode = 'auto';
let currentOrientation = 'vertical';
let activeFrame = frame;

async function syncOrientation() {
  if (busy || blob) return;

  const next = orientationMode === 'auto'
    ? (landscapeViewport.matches ? 'horizontal' : 'vertical')
    : orientationMode;
  if (next === currentOrientation) return;

  busy = true;
  orientation.disabled = true;
  let applied = false;
  try {
    const nextFrame = new Image();
    nextFrame.src = window.moldurasCasamento[next];
    await nextFrame.decode();
    const landscape = next === 'horizontal';
    for (const canvas of [preview, c]) {
      canvas.width = landscape ? 1920 : 1080;
      canvas.height = landscape ? 1080 : 1920;
    }
    activeFrame = nextFrame;
    frame.src = nextFrame.src;
    currentOrientation = next;
    document.body.classList.toggle('landscape', landscape);
    drag = null;
    pinch = null;
    setZoom(1);
    applied = true;
  } catch {
    status('Não foi possível carregar a moldura desse formato.');
  } finally {
    busy = false;
    orientation.disabled = false;
  }
  // A janela pode girar novamente enquanto a moldura está carregando.
  if (applied && orientationMode === 'auto') await syncOrientation();
}

orientation.onchange = () => {
  if (busy || blob) {
    orientation.value = orientationMode;
    return;
  }
  orientationMode = orientation.value;
  return syncOrientation();
};

if (landscapeViewport.addEventListener) {
  landscapeViewport.addEventListener('change', syncOrientation);
} else {
  landscapeViewport.addListener(syncOrientation);
}
void syncOrientation();
