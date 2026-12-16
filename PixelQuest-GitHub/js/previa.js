'use strict';
// Laboratório isolado. As únicas entradas são as peças predefinidas de cada fase.
// HTML e CSS são aplicados aos exemplos. Os eventos usam as APIs reais do DOM.
function mostrarPrevia(host,id,respostas){
  const raiz=host.shadowRoot||host.attachShadow({mode:'open'});
  const [a,b,c]=respostas;
  const $p=s=>raiz.querySelector(s);
  const desenhar=(html,estilos='')=>{
    raiz.innerHTML=`<style>
      :host{display:block;width:100%}*{box-sizing:border-box}
      section{display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:wrap;text-align:center;color:#201943;min-height:62px}
      p,h1,h3{margin:0}h1{font-size:1.75rem}h3{font-size:1.15rem}
      a[href]{color:#5134c0;font-weight:700}button,input{font:inherit;color:inherit}
      button{background:#48379a;color:#fff;border:0;border-radius:6px;padding:7px 14px;font-weight:bold;cursor:pointer}
      button:active{background:#7860e3}input{border:2px solid #8e84b0;border-radius:6px;background:white;padding:7px;width:145px}
      small{font-size:.88rem;color:#575077}strong{color:#493688}
      .caixa{background:#cdc8ed;border-radius:5px;width:85%;max-width:350px;padding:5px}
      .bloco{width:26px;height:20px;background:#6751c9;box-shadow:inset 0 -3px #49338e;border-radius:3px}
      .bloco:nth-child(even){background:#f29a31;box-shadow:inset 0 -3px #b2581e}
      .chip{background:#d7d0fc;padding:5px 9px;border-radius:5px;font-weight:700}
      .acesa,.ativo{background:#ffe74f!important;color:#362969!important;box-shadow:0 0 14px #ffb841}
      .pista{width:110px;display:grid;gap:3px;padding:4px;background:#d8d3ee;border:1px solid #bfbad6;border-radius:5px}
      .pista .bloco{width:100%;height:12px}
      ${estilos}</style><section>${html}</section>`;
    raiz.querySelectorAll('a').forEach(link=>link.addEventListener('click',e=>e.preventDefault()));
  };
  const blocos=n=>'<div class="bloco"></div>'.repeat(n);
  function simular(larguras,fn){
    desenhar(larguras.map(l=>`<div><small>${l} px</small>${fn(l)}</div>`).join(''));
  }
  switch(id){
    case 0:{
      const tag=a||'p';
      desenhar(`<${tag}>Ilha do Céu</${tag}><small>${a?tag==='p'?'Parágrafo':'Título de nível '+tag[1]:'Sem marcação'}</small>`);
      break;
    }
    case 1:{
      desenhar(`<a ${a||'data-x'}="${b||''}">Viajar</a><span id="portal" class="chip">Portal</span><small>${a==='href'&&b?'Destino '+b:'Sem destino'}</small>`);
      $p('a').onclick=()=>{if(a==='href'&&b==='#portal')$p('#portal').classList.add('ativo')};
      break;
    }
    case 2:{
      desenhar(`<img src="assets/cristal.svg" alt="${a==='alt'?b||'':''}"><span>Alternativa de texto</span><strong>${a==='alt'&&b?b:'Ausente'}</strong>`);
      break;
    }
    case 3:{
      desenhar(`<label for="${a||''}">E-mail</label><input id="contato" type="${b||'text'}" autocomplete="off" placeholder="Exemplo" required><small>${a==='contato'?'Rótulo associado':'Sem associação'}</small>`);
      break;
    }
    case 4:{
      const bot=c||'span';
      desenhar(`<div class="chip">${a||'?'} · Mapa</div><div class="chip">${b||'?'} · Conteúdo</div><${bot}>Abrir</${bot}>`);
      if(c==='button')$p('button').onclick=e=>{e.target.textContent='Aberto!'};
      break;
    }
    case 5:
      desenhar('<div><span class="flor">✿</span><span class="flor" id="sol">✿</span><span class="flor">✿</span></div>',`.flor{display:inline-block;font-size:38px;line-height:1;color:#bb5697;margin:0 8px;text-shadow:1px 2px #532c72}${a||'.nenhum'}{color:gold}`);break;
    case 6:
      desenhar('<div class="sinal">Ponte à vista!</div>',`.sinal{background:navy;color:navy;border:3px solid #4632af;padding:9px 22px;border-radius:5px;font-weight:700;${a||'--x'}:${b||'unset'}}`);break;
    case 7:{
      desenhar(`<div class="limite"><div class="bau">Baú</div></div><strong></strong>`,`.limite{width:160px;outline:2px dashed #e04066;outline-offset:2px;margin-right:38px}.bau{color:#644085;background:#ffdc88;line-height:16px;width:160px;padding:12px;border:4px solid;box-sizing:${a||'content-box'}}`);
      $p('strong').textContent=$p('.bau').offsetWidth+' px';break;
    }
    case 8:
      desenhar('<div class="base"><div class="cartao">Byte <span class="selo">★</span></div></div>',`.base{width:100%;display:grid;place-items:center;position:relative}.cartao{background:#49388e;width:155px;height:56px;line-height:56px;color:white;border-radius:6px;position:${a||'static'}}.selo{font-size:1.42rem;color:#ffd642;text-shadow:1px 1px #682d22;line-height:1;position:${b||'static'};top:0;right:0}`);break;
    case 9:
      desenhar('<span id="rubi" class="gema">◆</span><small>id="rubi" · class="gema"</small>',`span{font-size:46px;text-shadow:2px 2px #311247;line-height:1}#rubi{color:violet}.gema{color:cyan}${a||'.nenhum'}{color:gold}`);break;
    case 10:
      desenhar(`<div class="caixa">${blocos(3)}</div>`,`.caixa{display:${a||'block'};justify-content:${b||'initial'};gap:4px}`);break;
    case 11:
      desenhar(`<div class="caixa">${blocos(3)}</div>`,`.caixa{display:flex;height:78px;flex-direction:${a||'row'};justify-content:${b||'flex-start'};align-items:${c||'flex-start'};gap:3px}.bloco{height:13px}`);break;
    case 12:
      desenhar(`<div class="caixa">${blocos(6)}</div>`,`.caixa{display:grid;grid-template-columns:repeat(${a||3},1fr);${b||'--x'}:8px}.bloco{width:100%;height:16px}`);break;
    case 13:
      simular([360,600,900],l=>{
        const ativa=a==='max-width'?l<=600:a==='min-width'?l>=600:a==='width'?l===600:false;
        return `<div class="chip" style="width:76px;margin-top:4px">${ativa&&b==='block'?'Mapa':'—'}</div>`;
      });break;
    case 14:
      simular([375,1024],l=>{
        const ativa=b==='min-width'?l>=768:b==='max-width'?l<=768:false;
        return `<div class="pista" style="grid-template-columns:${ativa&&c?`repeat(${c},1fr)`:a||'1fr'}">${blocos(3)}</div>`;
      });break;
    case 15:{
      desenhar('<div id="aviso" class="chip">Lua nova</div><small>id="aviso"</small>');
      const placa=a&&$p(a);if(placa&&b)placa[b]='Lua cheia';
      break;
    }
    case 16:{
      desenhar('<button>Tocar sino</button><strong>0 toques</strong>');let n=0;
      const tocar=()=>{$p('strong').textContent=(++n)+(n===1?' toque':' toques');nota(988,.45,0,.08,'sine')};
      if(b==='tocar()')tocar();else if(a&&b==='tocar')$p('button').addEventListener(a,tocar);
      break;
    }
    case 17:{
      desenhar('<button>Interruptor</button><span class="chip">Apagada</span>');
      const luz=$p('span');
      if(a==='classList'&&b)$p('button').addEventListener('click',()=>{
        luz.classList[b]('acesa');luz.textContent=luz.matches('.acesa')?'Acesa':'Apagada';
      });break;
    }
    case 18:{
      desenhar('<button>Coletar</button><strong>0</strong><span class="chip">Fechado</span>');let energia=0;
      $p('button').addEventListener('click',()=>{
        if(a==='+=')energia+=1;else if(a==='-=')energia-=1;else if(a==='=')energia=1;
        const ok=b==='>='?energia>=3:b==='==='?energia===3:b==='>'?energia>3:false;
        $p('strong').textContent=energia;$p('span').classList.toggle('ativo',ok);$p('span').textContent=ok?'Aberto':'Fechado';
      });break;
    }
    case 19:{
      desenhar('<button id="chave">Ativar</button><span class="chip">Portal inativo</span>');
      const chave=a&&$p(a),portal=$p('span');
      if(chave&&b&&c)chave.addEventListener(b,()=>{
        portal.classList[c]('ativo');portal.textContent=portal.matches('.ativo')?'Portal ativo':'Portal inativo';
      });break;
    }
  }
}
