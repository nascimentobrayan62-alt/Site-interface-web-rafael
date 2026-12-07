const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
function hl(t,l){const e=t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const kw='int|String|var|for|if|return|void|print|main|git|init|add|commit|push|remote|branch|color|background|border|padding|font-size|box-shadow|display|flex|grid';
const re=new RegExp('(\\/\\/.*'+(l=='sh'?'|#.*':'')+'|\\/\\*[\\s\\S]*?\\*\\/)|("[^"]*"|\'[^\']*\')|(&lt;\\/?[\\w!-]+)|\\b('+kw+')\\b','g');
return e.replace(re,(m,c,s,t2,k)=>c?`<span class=cm>${c}</span>`:s?`<span class=s>${s}</span>`:t2?`<span class=tg>${t2}</span>`:`<span class=k>${k}</span>`)}
function highlight(el){el.innerHTML=hl(el.dataset.src||el.textContent,el.dataset.hl);}
function initCode(){$$('code[data-hl]').forEach(c=>{c.dataset.src=c.dataset.src||c.textContent;highlight(c)});}
$$('.copy').forEach(b=>b.onclick=()=>{const c=b.closest('.code')?.querySelector('code')||$('#shapeCode');navigator.clipboard.writeText(c.dataset.src||c.textContent);b.textContent='Copiado!';setTimeout(()=>b.textContent='Copiar',1200)});
const setTheme=()=>{const d=document.documentElement;d.dataset.theme=d.dataset.theme=='light'?'dark':'light'};
$('#theme').onclick=setTheme;$('#burger').onclick=()=>$('#menu').classList.toggle('open');$('#menu').onclick=()=>$('#menu').classList.remove('open');
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=h.scrollTop/(h.scrollHeight-h.clientHeight)*100+'%';$('#top').classList.toggle('show',h.scrollTop>500)});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.08});$$('.reveal').forEach(r=>io.observe(r));
const secs=[['sobre','Sobre a disciplina'],['html','HTML'],['css','CSS'],['svg','SVG'],['animacoes','Animações'],['frontend','Frontend'],['vscode','VS Code'],['github','GitHub'],['localhost','Localhost'],['formspree','Formspree'],['backend','Backend Dart'],['integracao','Front + Back'],['conclusao','Conclusão']];
$('#quick').innerHTML=secs.map(s=>`<a href="#${s[0]}">${s[1]} →</a>`).join('');
const tl=[['🧱','HTML','Estruturação do conteúdo.'],['🎨','CSS','Estilização e layout.'],['📐','SVG','Formas vetoriais por código.'],['✨','Animações','Movimento e interatividade.'],['🖥️','Frontend','Interface e interação.'],['🛠️','VS Code e GitHub','Ferramentas e organização.'],['🌐','Localhost','Servidor local e testes.'],['📨','Formspree','Formulários que recebem respostas.'],['⚙️','Backend com Dart','Lógica e processamento.']];
$('#timeline').innerHTML=tl.map((t,i)=>`<div><span>${t[0]}</span> <b>${i+1}. ${t[1]}</b><br><small>${t[2]}</small></div>`).join('');
const txt='<h1>Olá, web!</h1>\n<style>\n  h1 { color: #00D5FF; }\n</style>\n<svg><circle r="20"/></svg>';let ti=0;
setInterval(()=>{if(ti<=txt.length){$('#typed').dataset.src=txt.slice(0,ti++);$('#typed').dataset.hl='html';highlight($('#typed'))}},70);
const cv=$('#particles'),cx=cv.getContext('2d');let ps=[];function rs(){cv.width=cv.offsetWidth;cv.height=cv.offsetHeight}rs();addEventListener('resize',rs);
for(let i=0;i<40;i++)ps.push({x:Math.random()*cv.width,y:Math.random()*cv.height,v:.2+Math.random()*.5,r:1+Math.random()*2});
(function f(){cx.clearRect(0,0,cv.width,cv.height);cx.fillStyle='#00D5FF88';ps.forEach(p=>{p.y-=p.v;if(p.y<0)p.y=cv.height;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()});requestAnimationFrame(f)})();
const g=document.createElement('div');g.id='glow';document.body.append(g);addEventListener('mousemove',e=>{g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'});
$$('.screen').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg)`};c.onmouseleave=()=>c.style.transform=''});
const lk=$$('#menu a'),so=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&lk.forEach(a=>a.style.color=a.hash=='#'+e.target.id?'var(--c)':'')),{threshold:.35});$$('section[id]').forEach(x=>so.observe(x));
