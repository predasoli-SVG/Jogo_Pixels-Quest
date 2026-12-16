'use strict';
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const app=$('#app'), modal=$('#modal'), toast=$('#toast');
const n2=n=>String(n).padStart(2,'0');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const chave='pixelquest-front-v1';
const padrao=()=>({ganhas:[],amigo:-1,erros:{},dicas:[],som:true,musica:false,reduzir:matchMedia('(prefers-reduced-motion: reduce)').matches,auto:false,votos:[0,0,0,0]});
let dados=padrao(), temporario=false;
try{Object.assign(dados,JSON.parse(localStorage.getItem(chave))||{})}catch{temporario=true}
function salvar(){try{localStorage.setItem(chave,JSON.stringify(dados))}catch{temporario=true}}
function ajustar(){document.documentElement.classList.toggle('reduzir',dados.reduzir)}
ajustar();
let tela='inicio',ilha=0,treino=false,sessao=null,partida=null,retorno=null,tempoToast;
const atual=()=>Math.min(dados.ganhas.length,19);
const total=()=>dados.ganhas.length*3;
const completo=()=>dados.ganhas.length===20;
function aviso(txt){
  toast.textContent=txt;toast.classList.add('visivel');
  clearTimeout(tempoToast);tempoToast=setTimeout(()=>toast.classList.remove('visivel'),3000);
}
// Efeitos e música original por síntese no navegador.
let audio, musicaTimer;
function ativarAudio(){
  if(!dados.som)return;
  try{
    if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
    if(audio.state==='suspended')audio.resume().catch(()=>{});
    if(!musicaTimer&&dados.musica)trilha();
  }catch{}
}
function nota(freq,dur=.08,delay=0,vol=.054,onda='square'){
  if(!dados.som||!audio||document.hidden)return;
  const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;
  o.type=onda;o.frequency.value=freq;g.gain.setValueAtTime(.0001,t);
  g.gain.exponentialRampToValueAtTime(vol,t+.009);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+dur+.01);
}
function efeito(nome){
  const fx={clic:[550,825],sim:[523,659,784,1047],erro:[260,196],pulo:[330,494],queda:[196,147,110],gema:[988,1319,1568],fim:[523,659,784,1047,784,1047,1319],porta:[392,494,587,784]};
  (fx[nome]||fx.clic).forEach((n,i)=>nota(n,nome==='fim'?.28:.125,i*(nome==='fim'?.111:.065),nome==='clic'?.025:.043));
}
function trilha(){
  clearInterval(musicaTimer);musicaTimer=null;
  if(!dados.som||!dados.musica||!audio)return;
  const tema=[76,0,79,0,83,81,79,74,72,76,79,0,81,79,76,0,74,76,78,81,83,0,81,0,79,78,76,74,71,74,76,0];
  let i=0;
  musicaTimer=setInterval(()=>{
    const f=m=>440*2**((m-69)/12),k=i++%32,b=[48,45,50,43][k>>3];
    if(k%4===0)nota(f(b),.86,0,.034,'triangle');
    if(tema[k])nota(f(tema[k]),.43,0,.02,'triangle');
    if(k%2===1)nota(f(b+12+(k%4===1?7:12)),.28,0,.009,'sine');
  },210);
}
function botao(acao,label,ico='',cls='',extra=''){
  return `<button class="btn ${cls}" data-action="${acao}" ${extra}>${ico?icone(ico):''}${label}</button>`;
}
function quadrado(acao,alt,ico){
  return `<button class="square" title="${alt}" aria-label="${alt}" data-action="${acao}">${icone(ico)}</button>`;
}
function placar(){
  return `<button class="score" data-action="progresso" title="Meu progresso" aria-label="Meu progresso, ${total()} de 60 cristais">${icone('gema')}${total()}<span>/ 60</span></button>`;
}
const somBtn=()=>quadrado('som',dados.som?'Desligar som':'Ligar som',dados.som?'som':'mudo');
const fullBtn=()=>document.fullscreenEnabled?quadrado('tela',document.fullscreenElement?'Sair da tela cheia':'Tela cheia',document.fullscreenElement?'reduzir':'tela'):'';
const barra=(esquerda,pausa=false)=>`<header class="bar">${esquerda}<div class="bar-right">${somBtn()}${fullBtn()}${pausa?quadrado('pausa','Pausar','pausa'):quadrado('opcoes','Configurações','opcoes')}</div></header>`;
function mudar(proxima){
  fechar();
  if(partida){partida.destruir();partida=null}
  tela=proxima;
  window.scrollTo(0,0);
  app.focus({preventScroll:true});
  toast.classList.remove('visivel');
}
function inicio(){
  mudar('inicio');treino=false;
  app.innerHTML=`<section class="home">
    ${estrelas(70)}
    ${barra(placar())}
    <div class="home-panel">
      <h1 class="wordmark">${titulo()}${['s1','s2','s3'].map(c=>icone('brilho',c)).join('')}</h1>
      <div class="subtitle px"><i></i>Front-End<i></i></div>
      <nav class="menu" aria-label="Menu principal">
        ${botao('jogar',completo()?'Rejogar':total()?'Continuar':'Jogar','jogar','yellow primary '+(total()?'resume':''))}
        ${botao('mapa','Mapa de fases','mapa','secondary')}
        <button data-action="ajuda" class="textbtn guide">${icone('livro')}Como jogar</button>
      </nav>
    </div>
    <footer class="home-foot">
      <button class="textbtn" data-action="creditos">${icone('coracao')}Créditos</button>
      <button class="textbtn" data-action="diagnostico">${icone('lista')}Diagnóstico</button>
    </footer>
  </section>`;
  if(temporario)aviso('Progresso disponível apenas nesta sessão.');
}
function fechar(){if(modal.open)modal.close();if(partida)partida.pausar(false);retorno=null}
function janela(tit,body,voltar='',fixa=false){
  if(partida)partida.pausar(true);
  retorno=voltar;
  modal.dataset.fixa=fixa?'1':'';
  modal.innerHTML=`<div class="card janela"><div class="row spread cab-modal">
    <h2 class="px" id="dialog-title">${tit}</h2>${fixa?'':quadrado('fechar','Fechar','fechar')}</div>${body}</div>`;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
function fecharOuVoltar(){const acao=retorno; if(acao)agir(acao);else fechar()}
modal.addEventListener('cancel',e=>{e.preventDefault();if(!modal.dataset.fixa)fecharOuVoltar()});
modal.addEventListener('click',e=>{if(e.target===modal&&!modal.dataset.fixa)fecharOuVoltar()});
document.addEventListener('fullscreenchange',()=>{$$('[data-action=tela]').forEach(b=>b.outerHTML=fullBtn())});
function agir(a,b){
  switch(a){
    case 'inicio':inicio();break;
    case 'som':
      dados.som=!dados.som;salvar();ativarAudio();trilha();
      $$('[data-action=som]').forEach(el=>el.outerHTML=somBtn());
      if(dados.som)efeito('clic');break;
    case 'tela':
      (document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>aviso('O navegador bloqueou a tela cheia.'));break;
    case 'fechar':fecharOuVoltar();break;
    default:comando(a,b);
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-action]');
  if(!b||b.disabled)return;const a=b.dataset.action;
  ativarAudio();if(!['som','executar','auto'].includes(a))efeito('clic');
  agir(a,b);
});
inicio();
function contagem(i){return dados.ganhas.filter(f=>Math.floor(f/5)===i).length}
function mapa(i=ilha){
  mudar('mapa');ilha=i;
  const bioma=ilhas[i],pontos=[60,35,53,27,46],livre=treino||completo();
  app.innerHTML=`<section class="mapa mundo-${i}" style="--cor:${bioma.cor}">
    <div class="paisagem"></div>${estrelas(45)}
    ${barra(`<div class="row">${quadrado('inicio','Menu principal','casa')}${placar()}</div>`)}
    <div class="mapa-cab">
      <span class="px">Ilha ${i+1} · ${bioma.tema}</span>
      <h1 class="px">${bioma.nome}</h1>
    </div>
    <div class="caminho">
      <svg viewBox="0 0 1000 400" preserveAspectRatio="none" class="rota" aria-hidden="true">
        <path id="trilha" d="M100 240 Q180 113 300 140 T500 212 C590 233 630 80 700 108 S853 216 900 184" fill="none" stroke="#22123f" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 22"/>
        <use href="#trilha" stroke="#ffe15c" y="-2"/>
      </svg>
      ${pontos.map((y,j)=>{
        const id=i*5+j,ganha=dados.ganhas.includes(id),ativa=id===atual()&&!completo(),lock=!livre&&id>atual();
        const label=`Fase ${id+1} · ${fases[id].titulo} · ${lock?'Bloqueada':ganha?'Concluída':'Jogar'}`;
        return `<div class="no ${ativa?'aqui':ganha?'feita':lock?'bloqueada':'aberta'}" style="left:${10+j*20}%;top:${y}%">
          <canvas width="100" height="78" aria-hidden="true"></canvas>
          <button class="px" title="${label}" data-action="fase" data-i="${id}" aria-label="${label}">
            ${lock?icone('tranca'):n2(id+1)}
          </button>
          <span class="nome-fase">${lock?'Fase '+n2(id+1):fases[id].topico}</span>
          ${ganha?`<div class="tesouro">${icone('gema').repeat(3)}</div>`:''}
        </div>`;
      }).join('')}
    </div>
    <div class="rodape-mapa">
      <div class="info-mapa row spread">
        <span>${treino?'Treine qualquer fase sem alterar a aventura.':completo()?'Você restaurou as quatro ilhas!':`Aventura · ${dados.ganhas.length} de 20 fases${i*5>atual()?' · Ilha bloqueada':''}`}</span>
        <button class="textbtn" data-action="treino">${icone(treino?'controle':'codigo')}${treino?'Voltar à aventura':'Treino livre'}</button>
      </div>
      <nav class="lista-ilhas" aria-label="Ilhas">
        ${ilhas.map((m,j)=>`<button class="frame mini mundo-${j}" style="--cor:${m.cor}" data-action="ilha" data-i="${j}" aria-pressed="${i===j}" aria-label="Ilha ${j+1}, ${m.tema}, ${contagem(j)} de 5 fases">
          <div class="paisagem"></div><span class="px">${m.tema}</span>
          <div class="mini-rodape">${m.nome} <b>${!livre&&j*5>atual()?icone('tranca'):contagem(j)+'/5'}</b></div>
        </button>`).join('')}
      </nav>
    </div>
  </section>`;
  $$('.no canvas').forEach((c,j)=>{
    const g=c.getContext('2d');terreno(g,50,41,90,ilha,j*3,32);
    if(c.parentElement.classList.contains('aqui'))robo(g,19,41);
    else if(j===4) {g.save();g.scale(.72,.72);portal(g,110,57,.55,livre||atual()>=ilha*5+j,ilha);g.restore()}
  });
}
function ajuda(){
  janela('Como jogar',`<p class="sub">Uma falha no código desfez as pontes entre as quatro ilhas. Ajude Byte a chegar à Torre Lunar!</p>
    <div class="etapas">
      <div>${icone('codigo')}<p><b>Complete o código.</b> Escolha uma peça para cada lacuna. Para trocar uma resposta, toque nela. Veja a prévia e pressione <strong>Executar</strong>.</p></div>
      <div>${icone('controle')}<p><b>Faça a travessia.</b> Ande com <kbd>A</kbd> <kbd>D</kbd> ou as setas. Pule com <kbd>Espaço</kbd>, <kbd>W</kbd> ou a seta para cima. No celular, use os controles na tela.</p></div>
      <div>${icone('gema')}<p><b>Colete os três cristais</b> e entre no portal. Se cair, Byte volta ao último cristal. Você pode ligar o piloto automático depois de acertar o código.</p></div>
    </div>
    <p class="dim">Cada ilha libera um companheiro. Toque no placar de cristais para escolher quem viaja com Byte. O treino livre permite praticar qualquer fase sem alterar o progresso da aventura.</p>
    <div class="actions">${botao(tela==='inicio'?'jogar':'fechar',tela==='inicio'?'Jogar':'Entendi','jogar','yellow')}</div>`,tela==='fase'?'pausa':'');
}
function creditos(){
  janela('Créditos',`<div class="mini-logo">${titulo().replaceAll("pixel","creditoPixel").replaceAll("quest","creditoQuest")}</div>
    <p class="centro"><b>Programação Front-End</b><br>Jogo educativo de HTML, CSS e JavaScript</p>
    <div class="nomes">Júlia Pardim Vieira<br>Dafny Calvanese Siqueira<br>Isabelli Santos Firmino<br><strong>Enzo Predasoli</strong></div>
    <p class="centro dim">“Quem ensina também aprende!”</p>`);
}
function opcoes(){
  const linha=(key,title,desc)=>`<button aria-pressed="${dados[key]}" class="ajuste" data-action="ajuste" data-key="${key}">
    <span><b>${title}</b><small>${desc}</small></span><i></i></button>`;
  janela('Configurações',`<div class="ajustes">
    ${linha('som','Som do jogo','Efeitos de salto, coleta e vitória.')}
    ${linha('musica','Música','Trilha em 8 bits. Ativa o som do jogo.')}
    ${linha('auto','Piloto automático','Faz a travessia após o desafio de código.')}
    ${linha('reduzir','Reduzir animações','Desliga partículas e efeitos decorativos.')}
    </div>
    <div class="actions">${botao('fechar','Pronto','check','yellow')}<button class="textbtn perigo" data-action="reiniciar">Apagar progresso</button></div>`,tela==='fase'?'pausa':'');
}
function reiniciar(){
  janela('Apagar progresso?',`<p>Isso apaga os cristais, os companheiros, as fases concluídas e as estatísticas da aventura neste navegador. Os votos da turma e as configurações serão mantidos.</p>
    <div class="actions">${botao('fechar','Cancelar','','yellow')}${botao('zerar','Apagar')}</div>`,'opcoes');
}
function progresso(){
  const revisar=Object.keys(dados.erros).map(Number).sort((a,b)=>dados.erros[b]-dados.erros[a]);
  janela('Meu progresso',`<div class="destaque row center">${icone('gema')}${total()} / 60 cristais</div>
    <p>${dados.ganhas.length} de 20 fases concluídas na aventura.</p>
    <div class="stats">${ilhas.map((i,j)=>`<div style="--cor:${i.cor}">
      <div class="row spread"><b>${i.tema}</b><span>${contagem(j)} / 5</span></div><div class="medidor"><i style="width:${contagem(j)*20}%"></i></div>
    </div>`).join('')}</div>
    <div class="pets"><b>Companheiros de viagem</b><div class="colecao">${amigos.map((m,j)=>
      `<button class="amigo" data-action="amigo" data-i="${j}" aria-pressed="${dados.amigo===j}" ${contagem(j)<5?'disabled':''}><canvas width="26" height="19" aria-hidden="true"></canvas>${contagem(j)<5?icone('tranca')+' Ilha '+(j+1):m.nome}</button>`).join('')}</div>
      <small id="pet-info">${infoPet()}</small></div>
    <p class="dim">${revisar.length?`Vale revisar a fase ${n2(revisar[0]+1)}. O tema com mais tentativas extras foi <b>${fases[revisar[0]].topico}</b>.`:'Ainda não houve tentativas incorretas na aventura.'}</p>
    <div class="actions">${revisar.length?botao('revisar','Praticar de novo','codigo','yellow',`data-i="${revisar[0]}"`):botao('mapa','Mapa de fases','mapa','yellow')}</div>`,partida?.m.fim?'inicio':'');
  $$('.amigo canvas').forEach((c,j)=>pintarAmigo(c.getContext('2d'),j,13,10,1));
}
function infoPet(){return dados.amigo<0?'Complete uma ilha para ganhar um amigo. Se já tiver um, toque nele para equipar.':'Agora '+amigos[dados.amigo].nome+' viaja com Byte! Toque de novo para viajar sozinho.'}
function diagnostico(resultado=false,ultimo=-1){
  const soma=dados.votos.reduce((a,b)=>a+b,0);
  const mais=dados.votos.indexOf(Math.max(...dados.votos));
  const empate=dados.votos.filter(n=>n===dados.votos[mais]).length>1;
  janela(resultado?'Resultado da turma':'Diagnóstico',resultado?
    `<p class="sub">${soma} ${soma===1?'resposta registrada':'respostas registradas'} neste navegador.</p>
      <div class="stats">${ilhas.map((m,i)=>`<div style="--cor:${m.cor}"><div class="row spread"><b>${m.assunto}</b><span>${dados.votos[i]}</span></div><div class="medidor"><i style="width:${soma?dados.votos[i]/soma*100:0}%"></i></div></div>`).join('')}</div>
      <p class="dim">${ultimo>=0?`Voto registrado. Para treinar <b>${ilhas[ultimo].tema}</b>, comece na fase ${n2(ultimo*5+1)}.`:!soma?'Convide os colegas a votar neste dispositivo.':empate?'Há empate entre os temas mais votados.':`O assunto mais votado foi <b>${ilhas[mais].assunto}</b>. Pratiquem as fases ${mais*5+1} a ${mais*5+5}.`}</p>
      <div class="actions">${botao('diagnostico','Novo voto','pessoa')}${soma?botao('revisar','Treinar','jogar','yellow',`data-i="${(ultimo>=0?ultimo:mais)*5}"`):''}</div>
      ${soma?'<button class="textbtn limpar" data-action="limparvotos">Zerar votação</button>':''}`:
    `<p class="sub">Qual parte do Front-End você achou mais difícil de aprender?</p>
      <div class="votar">${ilhas.map((i,j)=>`<button data-action="votar" data-i="${j}"><span class="px" style="color:${i.cor}">${n2(j+1)}</span>${i.assunto}</button>`).join('')}</div>
      <p class="dim">Passe o mesmo dispositivo entre os colegas e peça um voto por pessoa. Os totais ficam só neste navegador, sem nomes.</p>
      <div class="actions">${botao('resultado','Ver resultados','lista')}</div>`);
}
function pausar(){
  janela('Jogo pausado',`<p class="sub">Fase ${n2(sessao.id+1)} · ${sessao.f.titulo}</p>
    <div class="pilha">${botao('fechar','Continuar','jogar','yellow')}${botao('refazer','Reiniciar fase','refazer')}${botao('mapa','Mapa de fases','mapa')}${botao('opcoes','Configurações','opcoes')}${botao('ajuda','Como jogar','livro')}${botao('inicio','Menu principal','casa')}</div>`);
}
function iniciarFase(id){
  if(!Number.isInteger(id)||id<0||id>19)return;
  if(!treino&&id>atual()){
    janela('Fase bloqueada',`<p>Conclua a fase ${n2(id)} para abrir esta passagem na aventura. Para praticar agora, use o treino livre.</p>
    <div class="actions">${botao('fechar','Voltar')}${botao('revisar','Treinar','codigo','yellow',`data-i="${id}"`)}</div>`);return;
  }
  mudar('fase');ilha=Math.floor(id/5);
  const f=fases[id],m=ilhas[ilha];
  sessao={id,f,respostas:f.lacunas.map(()=>''),ativa:0,dica:false,erros:0,ok:false,opcoes:f.lacunas.map((l,i)=>{
    const arr=l.opcoes.slice();
    const pos=(id*5+i*2+1)%3;
    [arr[0],arr[pos]]=[arr[pos],arr[0]];
    return arr;
  })};
  app.innerHTML=`<div class="jogar mundo-${ilha}" style="--cor:${m.cor}">
    <div class="fundo-jogo"><div class="paisagem"></div></div>
    ${barra(`<div class="row esquerda">${quadrado('mapa','Mapa de fases','mapa')}
      <div><div class="px fase-num">${treino?'Treino':'Fase'} ${n2(id+1)} <span>/ 20</span></div>
      <div class="lugar">${m.nome}</div></div></div>
      <div class="passos" aria-label="Ilha ${ilha+1}, fase ${id%5+1} de 5">${[0,1,2,3,4].map(n=>`<i class="${n<=id%5?'ok':''}"></i>`).join('')}</div>`,true)}
    <div class="corpo">
      <section class="palco">
        <div class="cenabox frame">
          <div class="cena" id="cena">
            <div class="paisagem"></div>
            <canvas id="tela" width="400" height="225" aria-label="Byte deve coletar os três cristais e entrar no portal à direita."></canvas>
            <div class="hud" id="coleta" aria-live="polite" aria-label="0 de 3 cristais">${icone('gema').repeat(3)}</div>
            <div class="hud bloqueio">${icone('tranca')}Ponte bloqueada</div>
          </div>
        </div>
        <div class="browser card">
          <div class="legenda row spread"><span class="row">${icone('olho')}Prévia</span><span>${id>=16?'Teste o botão':id===13||id===14?'Larguras simuladas':'Ao vivo'}</span></div>
          <div class="teste"><div id="demo"></div></div>
        </div>
      </section>
      <section id="painel" class="card missao">
        <div class="row spread topo"><span class="tema px">${m.tema}</span><span class="topico">${f.topico}</span></div>
        <h1>${esc(f.titulo)}</h1>
        <p class="tarefa">${esc(f.tarefa)}</p>
        <div id="editor"></div>
        <div id="escolha"></div><div id="retorno" role="status"></div>
        <div class="cmd row">${botao('dica','Dica','dica')}${botao('executar','Executar','jogar','yellow')}</div>
      </section>
    </div>
  </div>`;
  partida=new JogoCanvas($('#tela'),id,concluirFase);
  editar();
}
function destaque(txt){
  const tokens=txt.split(/(\/\/.*|".*?"|'[^']*'|const\b|let\b|document\b|function\b|if\b|else\b|[A-Za-z-]+(?=:)|<\/?[\w]+|[.#][\w-]+|[{}()<>;=])/g);
  return tokens.map((s,i)=>i%2?`<span class="tok ${/^['"]/.test(s)?'txt':/^[.#]/.test(s)?'sel':''}">${esc(s)}</span>`:esc(s)).join('');
}
function editar(){
  const {f,ativa,opcoes,respostas,id,ok}=sessao;
  const linhas=f.codigo.split('\n').map((ln,n)=>{
    const trecho=ln.split(/@(\d)/g).map((s,k)=>{
      if(k%2===0)return destaque(s);
      const i=Number(s);
      if(ok)return `<strong>${esc(respostas[i])}</strong>`;
      return `<button class="lacuna ${ativa===i?'atual':''} ${respostas[i]?'cheia':''}" data-action="lacuna" data-i="${i}" aria-label="Lacuna ${i+1}, ${respostas[i]?esc(respostas[i]):'vazia'}" aria-pressed="${ativa===i}">${esc(respostas[i])||'???'}</button>`;
    }).join('');
    return `<div class="linha"><i>${n+1}</i><code>${trecho}</code></div>`;
  });
  $('#editor').innerHTML=`<div class="arquivo"><span>${icone('codigo')}${['index.html','estilo.css','layout.css','portal.js'][ilha]}</span>${!ok?`<button data-action="limpar" title="Limpar código" aria-label="Limpar código">${icone('refazer')}</button>`:icone('check')}</div><div class="fonte">${linhas.join('')}</div>`;
  if(ok)return;
  $('#escolha').innerHTML=`<div class="row spread etiqueta"><b>${f.lacunas.length===1?'Escolha uma peça':`Escolha a peça ${ativa+1} de ${f.lacunas.length}`}</b>
    <span>${respostas.filter(Boolean).length} / ${respostas.length}</span></div>
    <div class="pecas">${opcoes[ativa].map((o,i)=>`<button class="peca" data-action="peca" data-i="${i}" aria-pressed="${respostas[ativa]===o}"><kbd>${i+1}</kbd><code>${esc(o)}</code></button>`).join('')}</div>`;
  mostrarPrevia($('#demo'),id,respostas);
}
function responder(i){
  const s=sessao;s.respostas[s.ativa]=s.opcoes[s.ativa][i];
  const vazia=s.respostas.indexOf('');if(vazia>=0)s.ativa=vazia;
  $('#retorno').textContent='';editar();
}
function mensagem(txt,tipo='erro'){
  const el=$('#retorno');el.className=tipo;el.textContent=txt;
}
function dica(){
  const s=sessao;s.dica=true;
  if(!treino&&!dados.dicas.includes(s.id)){dados.dicas.push(s.id);salvar()}
  mensagem(s.f.dica,'pista');
}
function executar(){
  const s=sessao;
  if(s.ok)return;
  const vazia=s.respostas.indexOf('');
  if(vazia>=0){s.ativa=vazia;editar();efeito('erro');mensagem('Escolha uma peça para cada lacuna destacada.','pista');return}
  const erro=corrigir(s.id,s.respostas);
  if(erro!==-1){
    s.ativa=erro;s.erros++;
    if(!treino){dados.erros[s.id]=(dados.erros[s.id]||0)+1;salvar()}
    editar();efeito('erro');mensagem(s.f.lacunas[erro].pista);return;
  }
  s.ok=true;editar();
  const trecho=$('#editor').outerHTML;
  $('#painel').innerHTML=`<div class="row sucesso px">${icone('check')}Código certo!</div>
    <h1>Ponte restaurada</h1>
    <p class="tarefa">${esc(s.f.licao)}</p>${trecho}
    <div class="mini-ajuda"><p id="alvo">Colete os três cristais e entre no portal.</p>
      <p><kbd>A</kbd> <kbd>D</kbd> ou setas para andar. <kbd>Espaço</kbd> para pular.</p>
      <p class="dim">${['Se cair, Byte volta ao último cristal.','Plataformas com faixa azul sobem e descem. Espere o momento de pular.','Pule na faixa turquesa com marcas brancas para dar um salto maior.','As plataformas de faixa vermelha somem pouco depois do pouso. Pule antes que o tempo acabe!'][ilha]}</p></div>
    <div class="cmd row">${botao('auto','Piloto automático','controle','blue')}</div>`;
  $('.jogar').classList.add('correndo');
  $('.bloqueio').remove();
  $('.browser').outerHTML=`<div class="controles card">
    <div class="row dupla">
      <button aria-label="Andar para a esquerda" class="btn direcao" data-mov="esq">${icone('jogar')}</button>
      <button aria-label="Andar para a direita" class="btn direcao" data-mov="dir">${icone('jogar')}</button>
    </div>
    <button class="btn yellow saltar" data-mov="pulo">Pular</button></div>`;
  partida.ligar();atualizarPiloto();
  $$('.controles button').forEach(b=>{
    b.oncontextmenu=e=>e.preventDefault();
    b.onpointerdown=e=>{
      if(modal.open||partida.m.auto)return;
      e.preventDefault();b.setPointerCapture(e.pointerId);ativarAudio();
      const mov=b.dataset.mov;
      if(mov==='pulo')partida.m.pular();else partida.m.mov[mov]=true;
      b.classList.add('pressionado');
    };
    const soltar=()=>{
      if(partida)partida.m.mov[b.dataset.mov]=false;b.classList.remove('pressionado');
    };
    b.onlostpointercapture=b.onpointercancel=b.onpointerup=soltar;
  });
  app.focus({preventScroll:true});window.scrollTo(0,0);
}
function atualizarPiloto(){
  if(!partida||!sessao.ok)return;
  const auto=partida.m.auto;
  $('[data-action=auto]').innerHTML=icone('controle')+(auto?'Assumir controle':'Piloto automático');
  $$('.controles button').forEach(b=>b.disabled=auto);
}
function concluirFase(){
  const {id,f,erros,dica}=sessao;
  const primeira=!dados.ganhas.includes(id);
  const resgate=!treino&&primeira&&id%5===4;
  if(!treino&&primeira){dados.ganhas.push(id);if(resgate)dados.amigo=ilha;salvar()}
  const fim=!treino&&id===19&&completo(),passou=(id+1)%5===0&&id!==19;
  const titulo=fim?'Aventura concluída!':passou&&!treino?'Ilha concluída!':'Fase concluída!';
  const premio=treino?'Treino concluído · progresso preservado':primeira?`+3 cristais · ${total()} de 60`:`${total()} de 60 cristais na aventura`;
  janela(titulo,`<div class="final">
    <div class="premio mundo-${ilha}"><div class="paisagem"></div><div>${fim?icone('trofeu'):icone('gema').repeat(3)}</div></div>
    <p class="ganho">${premio}</p>
    ${resgate?`<div class="resgate row center"><canvas width="26" height="19"></canvas><b>${amigos[ilha].nome} entrou para a equipe!</b></div>`:''}
    <p>${fim?'Byte restaurou as quatro ilhas! Você completou as 20 fases de Front-End.':passou&&!treino?`Próxima ilha · ${ilhas[ilha+1].nome}`:`${treino?'Treino':'Fase'} ${n2(id+1)} · ${esc(f.titulo)}`}</p>
    <p class="dim">${erros?`${erros+1} tentativas`:'Acertou de primeira'}${dica?' · Com dica':''}</p>
    <p class="aprendido">${esc(f.licao)}</p>
    <div class="pilha">
      ${fim?botao('progresso','Meu progresso','trofeu','yellow'):id<19?botao('proxima',passou?'Próxima ilha':'Próxima fase','jogar','yellow'):botao('mapa','Mapa de fases','mapa','yellow')}
      <div class="row center">${botao('refazer','Repetir','refazer','small')}${botao(fim||id===19?'inicio':'mapa',fim||id===19?'Início':'Mapa',fim||id===19?'casa':'mapa','small')}</div>
    </div>
  </div>`,'',true);
  if(resgate)pintarAmigo($('.resgate canvas').getContext('2d'),ilha,13,10,1);
}
function comando(a,b){
  const i=Number(b?.dataset.i);
  switch(a){
    case 'jogar':treino=false;iniciarFase(completo()?0:atual());break;
    case 'mapa':mapa(tela==='inicio'?Math.floor(atual()/5):ilha);break;
    case 'ilha':mapa(i);break;
    case 'treino':treino=!treino;mapa();break;
    case 'fase':iniciarFase(i);break;
    case 'revisar':treino=true;iniciarFase(i);break;
    case 'refazer':iniciarFase(sessao.id);break;
    case 'proxima':iniciarFase(sessao.id+1);break;
    case 'ajuda':ajuda();break;
    case 'creditos':creditos();break;
    case 'progresso':progresso();break;
    case 'amigo':
      if(contagem(i)<5)return;
      dados.amigo=dados.amigo===i?-1:i;salvar();
      $$('.amigo').forEach((bt,j)=>bt.setAttribute('aria-pressed',dados.amigo===j));
      $('#pet-info').textContent=infoPet();break;
    case 'diagnostico':diagnostico();break;
    case 'votar':dados.votos[i]++;salvar();diagnostico(true,i);break;
    case 'resultado':diagnostico(true);break;
    case 'limparvotos':janela('Zerar votação?',`<p>Os votos registrados neste navegador serão apagados. O progresso do jogo será mantido.</p><div class="actions">${botao('fechar','Cancelar','','yellow')}${botao('zerarvotos','Zerar')}</div>`,'resultado');break;
    case 'zerarvotos':dados.votos=[0,0,0,0];salvar();diagnostico();break;
    case 'opcoes':opcoes();break;
    case 'ajuste':{
      const k=b.dataset.key;dados[k]=!dados[k];
      if(k==='musica'&&dados.musica)dados.som=true;
      if(k==='som'&&!dados.som)dados.musica=false;
      ajustar();ativarAudio();trilha();salvar();
      if(k==='auto'&&partida?.m.ativa){partida.m.piloto(dados.auto);atualizarPiloto()}
      $$('[data-action=som]').forEach(el=>el.outerHTML=somBtn());
      $$('.ajuste').forEach(el=>el.setAttribute('aria-pressed',dados[el.dataset.key]));break;
    }
    case 'reiniciar':reiniciar();break;
    case 'zerar':dados.ganhas=[];dados.amigo=-1;dados.erros={};dados.dicas=[];salvar();inicio();break;
    case 'pausa':pausar();break;
    case 'lacuna':sessao.ativa=i;editar();break;
    case 'peca':responder(i);break;
    case 'limpar':sessao.respostas.fill('');sessao.ativa=0;$('#retorno').textContent='';editar();break;
    case 'dica':dica();break;
    case 'executar':executar();break;
    case 'auto':partida.m.piloto(!partida.m.auto);atualizarPiloto();app.focus({preventScroll:true});break;
  }
}
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||modal.open||e.composedPath().some(t=>t.nodeName==='INPUT'))return;
  const k=e.key.toLowerCase();
  if(k==='escape'){
    if(tela==='fase'&&!partida.m.fim)pausar();else if(tela==='mapa')inicio();return;
  }
  if(k==='enter'&&document.activeElement?.tagName!=='BUTTON'&&!e.repeat){
    if(tela==='inicio'){ativarAudio();agir('jogar');return}
    if(tela==='fase'&&!sessao.ok){ativarAudio();executar();return}
  }
  if(tela!=='fase'||partida.m.fim)return;
  if(!sessao.ok){
    if(!e.repeat&&['1','2','3'].includes(k)){ativarAudio();efeito('clic');responder(Number(k)-1)}
    return;
  }
  if(partida.m.auto)return;
  if(['arrowleft','arrowright','arrowup','a','d','w',' '].includes(k)){
    if(k===' '&&document.activeElement?.tagName==='BUTTON'&&!document.activeElement.dataset.mov)return;
    e.preventDefault();
    if(k==='a'||k==='arrowleft')partida.m.mov.esq=true;
    else if(k==='d'||k==='arrowright')partida.m.mov.dir=true;
    else if(!e.repeat)partida.m.pular();
  }
});
document.addEventListener('keyup',e=>{
  if(!partida)return;
  const k=e.key.toLowerCase();
  if(k==='a'||k==='arrowleft')partida.m.mov.esq=false;
  if(k==='d'||k==='arrowright')partida.m.mov.dir=false;
});
window.addEventListener('blur',()=>partida?.m.soltar());
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&partida?.m.ativa&&!partida.m.fim&&!modal.open)pausar();
});
