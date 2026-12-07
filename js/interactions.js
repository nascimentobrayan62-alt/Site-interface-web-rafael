// HTML explorer
const tagInfo={h1:'<h1> — título principal',p:'<p> — parágrafo',img:'<img> — insere imagem',a:'<a> — cria link',form:'<form> — formulário'};
$('#mock').onclick=e=>{const t=e.target.closest('[data-tag]');if(!t)return;$$('#mock .sel').forEach(x=>x.classList.remove('sel'));t.classList.add('sel');$('#tagInfo').textContent='Tag: '+tagInfo[t.dataset.tag]};
const ed=$('#ed'),upd=()=>$('#edOut').innerHTML=ed.value.replace(/<script[\s\S]*?<\/script>/gi,'');ed.oninput=upd;upd();
// CSS lab
const L=['cBg','cFg','cFs','cR','cSh','cP'].map(i=>$('#'+i));
function lab(){const[v1,v2,fs,r,sh,p]=L.map(x=>x.value),c=$('#lab');
Object.assign(c.style,{background:v1,color:v2,fontSize:fs+'px',borderRadius:r+'px',boxShadow:`0 8px ${sh}px #0008`,padding:p+'px'});
const code=`.cartao {\n  background: ${v1};\n  color: ${v2};\n  font-size: ${fs}px;\n  border-radius: ${r}px;\n  box-shadow: 0 8px ${sh}px #0008;\n  padding: ${p}px;\n}`;$('#labCode').dataset.src=code;highlight($('#labCode'))}
L.forEach(x=>x.oninput=lab);lab();
// SVG gallery
const star=(cx,cy,s)=>Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,r=i%2?s*.45:s;return(cx+r*Math.cos(a)).toFixed(0)+','+(cy+r*Math.sin(a)).toFixed(0)}).join(' ');
const shapes={
Círculo:['circle: círculo definido por centro (cx, cy) e raio r.',(o)=>`<circle cx="${o.cx}" cy="${o.cy}" r="${o.s}" ${o.a}/>`],
Quadrado:['rect com width = height.',o=>`<rect x="${o.cx-o.s}" y="${o.cy-o.s}" width="${o.s*2}" height="${o.s*2}" ${o.a}/>`],
Retângulo:['rect: x, y, width e height.',o=>`<rect x="${o.cx-o.s}" y="${o.cy-o.s/2}" width="${o.s*2}" height="${o.s}" ${o.a}/>`],
Triângulo:['polygon: lista de pontos x,y.',o=>`<polygon points="${o.cx},${o.cy-o.s} ${o.cx+o.s},${o.cy+o.s} ${o.cx-o.s},${o.cy+o.s}" ${o.a}/>`],
Estrela:['polygon com 10 pontos alternando raio externo e interno.',o=>`<polygon points="${star(o.cx,o.cy,o.s)}" ${o.a}/>`],
Path:['path: desenho livre com comandos M (mover), C (curva) e Z (fechar).',o=>`<path transform="translate(${o.cx} ${o.cy}) scale(${(o.s/50).toFixed(2)})" d="M0 -30 C40 -70 90 -10 0 50 C-90 -10 -40 -70 0 -30Z" ${o.a}/>`]};
let cur='Círculo';const S=['sFill','sStroke','sSize','sW','sX','sY'].map(i=>$('#'+i));
$('#shapeTabs').innerHTML=Object.keys(shapes).map(k=>`<button class="btn sm" data-k="${k}">${k}</button>`).join('');
$('#shapeTabs').onclick=e=>{if(e.target.dataset.k){cur=e.target.dataset.k;draw()}};
function draw(){const[f,st,s,w,x,y]=S.map(i=>i.value),o={cx:100+ +x,cy:100+ +y,s:+s,a:`fill="${f}" stroke="${st}" stroke-width="${w}"`},m=shapes[cur][1](o);
$('#shapeSvg').innerHTML=m;$('#shapeInfo').textContent=shapes[cur][0];
const code=`<svg viewBox="0 0 200 200">\n  ${m}\n</svg>`;$('#shapeCode').dataset.src=code;highlight($('#shapeCode'));
$$('#shapeTabs .btn').forEach(b=>b.classList.toggle('on',b.dataset.k==cur))}
S.forEach(i=>i.oninput=draw);draw();
$('#toggleCode').onclick=()=>{$('#shapeSvg').classList.toggle('hidden');$('.code2').classList.toggle('hidden');$('#toggleCode').textContent=$('#shapeSvg').classList.contains('hidden')?'Ver forma':'Ver código'};
$('.copy2').onclick=()=>navigator.clipboard.writeText($('#shapeCode').dataset.src);
// Frontend
const fs=['Texto alterado!','Outro texto!','Texto original.'];let fi=0;$('#fBtn').onclick=()=>$('#fText').textContent=fs[fi++%3];
let n=0;$('#inc').onclick=()=>$('#cnt').textContent=++n;$('#dec').onclick=()=>$('#cnt').textContent=--n;
$('#acc').onclick=()=>$('#accList').classList.toggle('hidden');$('#theme2').onclick=setTheme;
$('#valForm').onsubmit=e=>{e.preventDefault();const ok=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($('#vEmail').value);$('#vMsg').textContent=ok?'✔ E-mail válido':'✖ E-mail inválido';$('#vMsg').className='info '+(ok?'ok':'err')};
// Formspree
$('#contact').onsubmit=async e=>{e.preventDefault();const f=e.target,m=$('#cMsg');
if(![...f.querySelectorAll('[required]')].every(i=>i.value.trim()&&i.checkValidity())){m.textContent='✖ Preencha todos os campos corretamente.';m.className='info err';return}
const url=$('#endpoint').value.trim();
if(!url){m.textContent='✔ SIMULAÇÃO: validação concluída, nada foi enviado (nenhum endpoint configurado).';m.className='info ok';return}
try{const r=await fetch(url,{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)});m.textContent=r.ok?'✔ Enviado ao Formspree.':'✖ O Formspree recusou o envio.';m.className='info '+(r.ok?'ok':'err')}catch{m.textContent='✖ Falha de rede.';m.className='info err'}};
// Dart demo (JS reproduz a lógica)
$('#chk').onclick=()=>{const v=$('#num').value;$('#numOut').textContent=v===''||!Number.isInteger(+v)?'Digite um inteiro.':`${v} é ${v%2==0?'par':'ímpar'}`};
initCode();
