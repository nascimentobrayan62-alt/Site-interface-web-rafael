const SV='style="transform-box:fill-box;transform-origin:center;animation-duration:2.5s;animation-iteration-count:infinite;animation-timing-function:ease-in-out"';
const demos=[
['Círculo giratório','Rotação contínua em torno do centro com transform: rotate.',`<svg width="90" viewBox="0 0 100 100"><circle class="spin" cx="50" cy="50" r="40" fill="none" stroke="#00D5FF" stroke-width="6" stroke-dasharray="20 10"/></svg>`,'.spin{animation:spin 6s linear infinite}\n@keyframes spin{to{transform:rotate(360deg)}}'],
['Quadrado em movimento','Translação horizontal indo e voltando.',`<svg width="60" height="60"><rect class="a-move" ${SV} width="40" height="40" x="10" y="10" fill="#3987FF"/></svg>`,'@keyframes move{0%,100%{transform:translateX(-60px)}\n50%{transform:translateX(60px)}}'],
['Transformação geométrica','O border-radius vai de 50% a 0: círculo vira quadrado.',`<div class="shape a-morph"></div>`,'@keyframes morph{0%,100%{border-radius:50%}\n50%{border-radius:0}}'],
['Elemento pulsante','Escala que aumenta e diminui.',`<svg width="90" viewBox="0 0 100 100"><circle class="a-pulse" ${SV} cx="50" cy="50" r="22" fill="#9065FF"/></svg>`,'@keyframes pulse{0%,100%{transform:scale(1)}\n50%{transform:scale(1.5)}}'],
['Mudança de cores','O fill muda gradualmente entre cores.',`<svg width="90" viewBox="0 0 100 100"><circle class="a-color" ${SV} cx="50" cy="50" r="35"/></svg>`,'@keyframes color{33%{fill:#00d5ff}\n66%{fill:#9065ff}}'],
['Imagem animada','Uma <img> do HTML com rotação, escala e movimento.',`<img class="a-img" src="svg/logo.svg" width="70" alt="logo">`,'@keyframes wob{50%{transform:rotate(8deg)\n scale(1.2) translateX(20px)}}'],
['Animação combinada','Várias formas com movimentos simultâneos.',`<svg width="160" viewBox="0 0 160 80"><circle class="a-move" ${SV} cx="30" cy="40" r="14" fill="#3987FF"/><rect class="a-spin" ${SV} x="70" y="26" width="28" height="28" fill="#00D5FF"/><polygon class="a-pulse" ${SV} points="130,20 150,60 110,60" fill="#9065FF"/></svg>`,'.a-move{animation-name:move}\n.a-spin{animation-name:spin}\n.a-pulse{animation-name:pulse}']];
$('#animGrid').innerHTML=demos.map((d,i)=>`<div class="card demo" data-i="${i}"><h3>${i+1}. ${d[0]}</h3><p>${d[1]}</p><div class="view">${d[2]}</div><button class="btn sm pp">Pausar</button> <button class="btn sm rs">Reiniciar</button><pre><code data-hl="css" data-src="${d[3].replace(/"/g,'&quot;')}">${d[3]}</code></pre></div>`).join('');
$('#animGrid').onclick=e=>{const c=e.target.closest('.demo');if(!c)return;const v=c.querySelector('.view');
if(e.target.classList.contains('pp')){v.classList.toggle('paused');e.target.textContent=v.classList.contains('paused')?'Iniciar':'Pausar'}
if(e.target.classList.contains('rs')){const h=demos[c.dataset.i][2];v.innerHTML='';void v.offsetWidth;v.innerHTML=h;v.classList.remove('paused');c.querySelector('.pp').textContent='Pausar'}};
const xb=$('#xBox'),xu=()=>xb.className='shape '+$('#xShape').value+' '+$('#xAnim').value;$('#xShape').onchange=$('#xAnim').onchange=xu;xu();
// GitHub
const gs=[['1. Criar repositório','git init cria o repositório; no GitHub, "New repository".'],['2. Adicionar arquivos','git add . prepara os arquivos.'],['3. Registrar alterações','git commit grava uma versão no histórico.'],['4. Atualizar projeto','Edite, git add e git commit novamente: nova versão.'],['5. Compartilhar','git push envia o projeto ao repositório remoto.']];
$('#gitSteps').innerHTML=gs.map((g,i)=>`<button class="btn sm" data-i="${i}">${g[0]}</button>`).join('')+'<p id="gitInfo" class="info" style="width:100%"></p>';
$('#gitSteps').onclick=e=>{if(e.target.dataset.i){$$('#gitSteps .btn').forEach(b=>b.classList.remove('on'));e.target.classList.add('on');$('#gitInfo').textContent=gs[e.target.dataset.i][1]}};
// Localhost
$('#reqBtn').onclick=()=>{const p=$('#pkt'),l=$('#reqLog');p.className='';void p.offsetWidth;p.className='go';l.textContent='→ GET /index.html HTTP/1.1';
setTimeout(()=>{l.textContent+='\n⚙ servidor localiza o arquivo…';p.className='back'},1000);setTimeout(()=>l.textContent+='\n← 200 OK (index.html)\n✔ navegador renderiza a página',2100)};
// Front + Back
const fl=['Usuário preenche e clica','Frontend (HTML/CSS/JS) captura a ação','Requisição enviada','Backend (ex.: Dart) recebe','Processamento (ex.: par ou ímpar)','Resposta gerada','Frontend exibe o resultado','Usuário vê a resposta'];
$('#flow').innerHTML=fl.map(f=>`<li>${f}</li>`).join('');
$('#flowBtn').onclick=()=>{const li=$$('#flow li');let i=0;li.forEach(x=>x.classList.remove('on'));const t=setInterval(()=>{li[i]?.classList.add('on');if(++i>=li.length)clearInterval(t)},600)};
