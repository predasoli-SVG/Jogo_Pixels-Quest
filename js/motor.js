'use strict';
// Física de passo fixo, independente da frequência do monitor.
const passagens=[
  [161,161,151,151,141,141], [157,136,161,140,119,142],
  [167,144,121,143,165,140], [158,129,102,130,106,133],
  [160,134,157,130,154,125,104],
  [155,134,110,133,150,124], [148,172,143,117,139,112],
  [166,142,115,138,116,143,160], [155,123,146,118,149,126,99],
  [159,130,99,123,149,131,101],
  [179,160,95,127,107,130], [172,150,89,125,155,138,114],
  [151,121,157,94,132,115,90], [167,136,107,136,165,103,90],
  [176,151,90,130,160,99,86],
  [142,169,136,113,144,113,139], [162,129,151,121,97,123,99],
  [165,137,110,141,111,140,112], [137,106,133,159,126,98,128],
  [167,139,108,136,106,132,101]
];
class Travessia{
  constructor(id,sinal=()=>{}){
    this.id=id;this.sinal=sinal;this.tempo=0;this.gemas=0;this.ativa=false;this.fim=false;
    this.auto=false;this.alvo=0;this.mov={};this.pedido=0;this.pulso=0;this.check=0;
    const alturas=passagens[id],n=alturas.length;
    this.pisos=alturas.map((y,i)=>{
      const ponta=i===0||i===n-1;
      const x=Math.round(27+(346/(n-1))*i);
      const largura=ponta?60:(id<4?52:id<10?46:id<15?41:37)+(i%2)*3;
      const mola=id>=10&&id<=14&&[[1],[1],[2],[4],[1,4]][id-10].includes(i);
      const fantasma=id>=15&&(i===2||(id>=17&&i===4));
      const elevador=!ponta&&!mola&&!fantasma&&((id>=5&&i===(id%3)+1)||(id>=12&&i===n-2));
      return {i,x,y,y0:y,w:largura,ponta,elevador,mola,fantasma,instante:null,oculto:false,cristal:[1,Math.floor(n/2),n-2].includes(i),pego:false};
    });
    this.byte={x:27,y:alturas[0],vx:0,vy:0,chao:0,dir:1,folga:.1};
  }
  soltar(){this.mov={};this.pedido=0}
  pular(){if(this.ativa&&!this.fim&&!this.auto)this.pedido=.15}
  piloto(on){
    this.soltar();this.auto=on;this.alvo=-1;
    if(on&&this.byte.chao<0)this.voltar(false);
  }
  voltar(som=true){
    const b=this.byte,p=this.pisos[this.check];
    b.x=p.x;b.y=p.y;b.vx=0;b.vy=0;b.chao=this.check;b.folga=.1;
    this.pulso=.26;this.alvo=-1;
    for(const piso of this.pisos){piso.oculto=false;piso.instante=null}
    if(som)this.sinal('queda');
  }
  bot(){
    const b=this.byte;
    if(b.chao>=0){
      const prox=this.pisos.find(p=>p.cristal&&!p.pego)||this.pisos.at(-1);
      const base=this.pisos[b.chao];
      if(Math.abs(b.x-base.x)>1.15)this.alvo=b.chao;
      else if(this.pulso<=0&&prox.i!==b.chao){
        this.alvo=b.chao+Math.sign(prox.i-b.chao);
        this.pedido=.12;
      }else this.alvo=b.chao;
    }
    const dest=this.pisos[this.alvo];
    if(!dest)return 0;
    const dx=dest.x-b.x;
    return Math.abs(dx)>1?Math.sign(dx):0;
  }
  passo(dt){
    if(!this.ativa||this.fim)return;
    const b=this.byte;
    this.tempo+=dt;
    this.pulso=Math.max(0,this.pulso-dt);
    for(const p of this.pisos){
      if(p.elevador)p.y=p.y0+Math.sin(2.2*this.tempo+p.i)*7;
      if(p.fantasma&&p.instante!==null){
        const idade=this.tempo-p.instante;
        p.oculto=idade>=1.85&&idade<3.25;
        if(idade>=3.25)p.instante=null;
        if(p.oculto&&b.chao===p.i)b.chao=-1;
      }
    }
    if(b.chao>=0)b.y=this.pisos[b.chao].y;
    const sinal=this.auto?this.bot():(this.mov.dir?1:0)-(this.mov.esq?1:0);
    if(sinal)b.dir=sinal;
    const base=this.pisos[b.chao];
    if(base?.fantasma&&base.instante===null)base.instante=this.tempo;
    if(b.chao>=0)b.folga=.11;
    else b.folga=Math.max(0,b.folga-dt);
    if(this.pedido>0&&b.folga>0){
      b.impulso=!!this.pisos[b.ultimo]?.mola;
      if(base)b.impulso=base.mola;
      b.vy=b.impulso?-407:-324;b.chao=-1;b.folga=0;this.pedido=0;this.sinal('pulo',b.x,b.y);
    }
    this.pedido=Math.max(0,this.pedido-dt);
    if(base)b.ultimo=base.i;
    const velocidade=b.chao>=0?103:(this.pisos.length===6?94:80)*(b.impulso?.86:1);
    b.vx=sinal*(this.auto?130:velocidade);
    b.x=Math.max(9,Math.min(391,b.x+b.vx*dt));
    if(b.chao>=0){
      const p=this.pisos[b.chao];
      if(Math.abs(b.x-p.x)>p.w/2+3)b.chao=-1;
    }
    if(b.chao<0){
      const antes=b.y;
      b.vy+=852*dt;b.y+=b.vy*dt;
      if(b.vy>0)for(const p of this.pisos){
        if(!p.oculto&&Math.abs(b.x-p.x)<=p.w/2+3&&antes<=p.y+.75&&b.y>=p.y){
          b.y=p.y;b.vy=0;b.chao=p.i;this.pulso=.14;
          this.sinal('pouso',b.x,b.y);break;
        }
      }
    }
    for(const p of this.pisos){
      if(p.cristal&&!p.pego&&Math.abs(b.x-p.x)<17&&Math.abs(b.y-p.y+7)<25){
        p.pego=true;this.gemas++;this.check=p.i;this.sinal('gema',p.x,p.y-23);
      }
    }
    const fim=this.pisos.at(-1);
    if(this.gemas===3&&b.chao===fim.i&&Math.abs(b.x-fim.x)<16){
      this.fim=true;this.soltar();this.sinal('fim',fim.x,fim.y-22);
    }
    if(b.y>259)this.voltar();
  }
}
const paletas=[
 ['#151231','#27214e','#453075','#745494','#463078','#226258','#458934','#97d832','#e5fc73','#ffca31'],
 ['#291438','#3b1f53','#70366d','#b55367','#813c83','#932f4e','#d45439','#ff9845','#ffdc6a','#ffd9da'],
 ['#0b1649','#1c2a65','#3049a4','#506fda','#2462ac','#2c8ece','#72c6f8','#bcf6ff','#f7ffff','#58ffdf'],
 ['#160e32','#251543','#472071','#7644b5','#622d95','#5332b6','#975bef','#cd8cff','#ffc3f3','#ffcc56']
];
function ret(ctx,color,x,y,w,h){
 ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function pixelArt(ctx,linhas,cores,x,y){
 for(let j=0;j<linhas.length;j++)for(let i=0;i<linhas[j].length;i++){
    const c=cores[linhas[j][i]];if(c)ret(ctx,c,x+i,y+j,1,1);
 }
}
const tinta={
 k:'#140e33',p:'#40355b',b:'#746ba0',l:'#afa8d9',i:'#dde8fe',w:'#fffdf0',
 v:'#101334',e:'#02b7ff',c:'#46fcff',a:'#ffab34',y:'#fff492',r:'#fb3739',d:'#a01f44',o:'#ef6721',m:'#a95b41'
};
const cabeca=[
 '......kkk..............',
 '.....kyyak.............',
 '.....kaook.............',
 '......kkk..............',
 '........k..............',
 '.....kkkkkkkkkkkk......',
 '....kwwwwwwwwwwwwkk....',
 '...kliwwwwwwwwwwwwwk...',
 '..klliiiiiiiiiiiiiiwk..',
 '..kliikkkkkkkkkkkkkik..',
 '..kllkkvvppvvvvvvvvkk..',
 '.kkkkkvvvvvvvvvvvvvvkk.',
 'kliilkveeecvvvvvceevvk.',
 'kiwwikvecccvvvvvccevvk.',
 'kiwilkvecwcvvvvvccevvk.',
 'klllbkvecccvvvvvccevvk.',
 '.kbbpkveeecvvvvvceevvk.',
 '..kkklkvvvvvvvvvvvvkk..',
 '...kbllkkkkkkkkkkkkik..',
 '....kbblliiiiiiiiiik...',
 '.....kkkkkkkkkkkkkk....'
];
const corpo=[
 '..kkkkkkkkkkkkk...',
 '.krrraaaaorrddk...',
 '.kdrroorrrrdddk...',
 '.kmkkdkkkkkkkk....',
 'kmmkwwikiiiwik....',
 'kmpkwilkicccikk...',
 'kmpklibkiieeikkk..',
 '.kpkkkpkllllkpk...',
 '..kkkkkkkkkkkk....'
];
function robo(ctx,x,y,tempo=0,dir=1,pulo=false,corrida=false){
  ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(dir,1);
  const passo=pulo?3:corrida?Math.round(Math.sin(tempo*18)*3):0;
  const f=tempo&&Math.sin(tempo*3)>0?1:0;
  const balanco=pulo?1:corrida?+!!(Math.abs(passo)<2):f;
  for(const [lado,d] of [[-1,-passo],[1,passo]]){
    const xx=lado<0?-7:1;
    ret(ctx,tinta.k,xx,-7,5,5);
    pixelArt(ctx,['.kkkkk..','klwwwik.','kliilllk','kkkkkkkk'],tinta,xx+d,-4-(d>1?1:0));
  }
  for(let i=0;i<13;i++){
    const yy=-13+Math.round(Math.sin(tempo*8-i*.5)*1.3)-balanco;
    ret(ctx,tinta.k,-8-i,yy,1,6);ret(ctx,tinta.r,-8-i,yy+1,1,3);ret(ctx,tinta.d,-8-i,yy+4,1,1);
  }
  pixelArt(ctx,corpo,tinta,-9,-13-balanco);
  pixelArt(ctx,cabeca,tinta,-11,-32-balanco);
  if(tempo&&tempo%4.8<.13)ret(ctx,tinta.v,-5,-20-balanco,13,4);
  ctx.restore();
}
function cristal(ctx,x,y,t,c='#52faff'){
  const px=Math.round(x),py=Math.round(y+1.6*Math.sin(t*3+x));
  ctx.save();ctx.translate(px,py);
  pixelArt(ctx,[
    '.....kkk.....','....kyyyk....','...kywwyck...','..kywwwccbk..','.kyyyccccbbk.',
    'kyywwccccbbbk','kccwwcccbbbek','kcccccbbbbeek','kccciccbbeeek','.kcciccbeeek.',
    '..kcccbbeek..','...kccbbek...','....kcbek....','.....kbk.....','......k......'
  ],{k:'#18104c',y:'#c5ffff',w:'#fff',c,b:'#00b4ff',e:'#3157e4',i:'#91fffb'},-6,-7);
  if((t+x)%2<.55){ret(ctx,'#fff',5,-10,1,5);ret(ctx,'#fff',3,-8,5,1)}
  ctx.restore();
}
function terreno(ctx,x,y,w,bioma=0,seed=1,alto=25){
  const c=paletas[bioma],r=(n,i,j,a,b)=>ret(ctx,c[n],i,j,a,b);
  const val=(i)=>Math.abs(Math.sin(155*i+581*seed)*1007)%1;
  ctx.save();ctx.translate(Math.round(x-w/2),Math.round(y));
  const W=Math.round(w);
  for(let i=1;i<W-1;i+=3){
    const forma=1-Math.abs(i*2/W-1);
    const h=Math.floor(7+forma*alto*(.44+val(i)*.65));
    const d=Math.min(3,W-i-1);
    r(0,i-1,0,d+2,h+3);r(1,i,3,d,h-2);
    if(val(i+3)>.3)r(2,i,6,d,Math.floor(.54*h));
    if(val(i+1)>.55)r(3,i,7,1,Math.floor(h*.36));
    if(val(i+2)>.52)r(4,i,9,d,3);
    const l=Math.floor(val(i+5)*6);
    r(5,i,4,d,3+l);r(6,i,2,d,2+Math.floor(l*.8));
    if(val(i+11)>.77){
      r(5,i,6,1,h+1);r(6,i,8,1,Math.floor(h*.5));r(7,i-1,9,2,1);r(6,i+1,12,1,2);
    }
  }
  r(0,0,0,W,6);r(6,1,2,W-2,3);r(7,1,1,W-2,2);r(8,2,0,W-4,1);
  for(let i=3;i<W-3;i+=3){
    const l=Math.round(val(i+1)*3);
    r(7,i,-l,1,l+1);r(8,i,-l,1,1);r(7,i+1,0,1,1);
    if(val(i+39)>.73){r(5,i,-4,1,4);r(9,i-1,-5,3,2);r(8,i,-6,1,2)}
    if(val(i+21)>.58)r(6,i,3,2,3);
  }
  ctx.restore();
}
function portal(ctx,x,y,t,on,mundo){
  const color=on?'#40f9fc':'#bf9df4',l=on?'#e6ffff':'#8e78c9';
  ctx.save();ctx.translate(Math.round(x),Math.round(y));const r=(c,a,b,w,h)=>ret(ctx,c,a,b,w,h);
  if(on){
    const halo=ctx.createRadialGradient(0,-21,4,0,-21,38);halo.addColorStop(0,'#39eaffd9');halo.addColorStop(1,'#00eaff00');
    r(halo,-40,-61,80,80);
  }
  for(let i=0;i<3;i++){
    const c=['#151137','#55407c','#9489c9'][i];
    r(c,-18+i,-36,36-i*2,36-i);r(c,-15+i,-41+i,30-i*2,8);r(c,-10+i,-45+i,20-i*2,6);
  }
  r('#21194d',-12,-32,24,32);r('#21194d',-9,-37,18,5);r('#21194d',-6,-39,12,3);
  r(on?'#269bd4':'#443773',-10,-31,20,31);r(on?'#22dade':'#503d86',-8,-35,16,35);
  for(const s of [-1,1]){
    r(l,s<0?-15:13,-33,2,30);
    for(let a=0;a<4;a++)r('#312454',s<0?-17:12,-6-8*a,6,2);
    r(color,s<0?-16:14,-29,2,3);
    r('#282051',s<0?-20:12,-6,8,6);r('#a498e0',s<0?-19:13,-5,6,2);
  }
  for(let j=0;j<11;j++){
    const u=t*2+j*.6,x=Math.sin(u)*7,y=-18+Math.cos(u)*14;
    r(on?'#d4ffff':'#7968b7',x-1,y,3,3);
  }
  r('#151337',-5,-48,10,9);r(color,-3,-47,6,7);r(l,-1,-46,2,4);
  if(!on){
    r('#171039',-7,-24,14,12);r('#ffcc68',-5,-22,10,8);r('#ffcc68',-4,-27,8,6);r('#231b4c',-2,-25,4,3);r('#382154',-1,-20,2,4);
  }
  ctx.restore();
}
// O cenário fica no CSS. O canvas desenha apenas os objetos do jogo.
class JogoCanvas {
  constructor(canvas,id,concluir){
    this.amigo={x:12,y:114};
    this.ctx=canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled=false;
    this.id=id;this.ilha=Math.floor(id/5);this.parado=false;
    this.t=0;this.ultimo=performance.now();this.acumulo=0;this.faiscas=[];this.terminou=0;
    this.m=new Travessia(id,(ev,x,y)=>{
      if(ev!=='pouso')efeito(ev);
      if(ev==='gema'||ev==='fim'){
        this.explosao(x,y,ev==='fim'?64:22);
        if(ev==='gema'){
          const barra=$('#coleta');
          if(barra){barra.children[this.m.gemas-1].classList.add('sim');barra.setAttribute('aria-label',this.m.gemas+' de 3 cristais')}
          if(this.m.gemas===3){efeito('porta');const msg=$('#alvo');if(msg)msg.textContent='Portal aberto! Entre nele para concluir.'}
        }else this.terminou=.67;
      }else if(ev==='pouso'||ev==='pulo')this.explosao(x,y-2,5);
    });
    this.concluir=concluir;this.loop=(agora)=>this.atualizar(agora);
    this.raf=requestAnimationFrame(this.loop);
  }
  explosao(x,y,n){
    if(dados.reduzir)return;
    for(let i=0;i<n;i++){
      const v=(n>5?60:24)*Math.random()+8,a=Math.random()*Math.PI*2;
      this.faiscas.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-22,cor:['#fff','#fff389','#3af8ff','#ffab45'][i%4],vida:.23+Math.random()*.37});
    }
  }
  pausar(v){this.parado=v;this.m.soltar();this.ultimo=performance.now()}
  destruir(){cancelAnimationFrame(this.raf)}
  ligar(){
    this.m.ativa=true;efeito('sim');this.m.pulso=.35;
    for(const p of this.m.pisos)if(!p.ponta)this.explosao(p.x,p.y,13);
    if(dados.auto)this.m.piloto(true);
  }
  atualizar(agora){
    this.raf=requestAnimationFrame(this.loop);
    const dt=Math.max(0,Math.min(.14,(agora-this.ultimo)/1000));
    this.ultimo=agora;
    if(this.parado)return;
    this.acumulo+=dt;this.t+=dt;
    while(this.acumulo>=1/120){this.m.passo(1/120);this.acumulo-=1/120}
    if(this.m.fim&&this.terminou>0){
      this.terminou-=dt;
      if(this.terminou<=0)this.concluir();
    }
    this.desenhar(dt);
  }
  desenhar(dt){
    const g=this.ctx,m=this.m,b=m.byte,t=dados.reduzir?0:this.t;
    g.clearRect(0,0,400,225);
    if(!dados.reduzir)for(let i=0;i<30;i++){
      const x=(i*157+this.t*7)%400,y=222-(i*31+(i%5+2)*t)%221;
      g.globalAlpha=.55+.38*Math.sin(i+t*1.4);
      ret(g,'#fffde0',x,y,i%3?1:2,i%3?1:2);
    }
    g.globalAlpha=1;
    for(const p of m.pisos){
      if((p.ponta||m.ativa)&&!p.oculto){
        if(p.fantasma&&p.instante!==null)g.globalAlpha=Math.max(.25,1-(m.tempo-p.instante)*.39);
        terreno(g,p.x,p.y,p.w,this.ilha,p.i+this.id*3,p.ponta?86:24);
        g.globalAlpha=1;
        if(p.mola){
          ret(g,'#162454',p.x-14,p.y-5,28,7);ret(g,'#18c2db',p.x-12,p.y-4,24,5);
          for(const dx of [-7,0,7]){ret(g,'#fff',p.x+dx-2,p.y-2,5,2);ret(g,'#fff',p.x+dx-1,p.y-4,3,2)}
        }
        if(p.fantasma){
          ret(g,'#391731',p.x-14,p.y,28,5);
          ret(g,'#ff8685',p.x-13,p.y+1,26*(p.instante===null?1:Math.max(0,1-(m.tempo-p.instante)/1.85)),3);
        }
        if(p.elevador){ret(g,'#29214c',p.x-7,p.y+6,14,5);ret(g,'#52faff',p.x-5,p.y+7,10,2)}
      }else{
        const l=p.x-p.w/2;
        for(let j=0;j<p.w-2;j+=7){
          ret(g,'#28205199',l+j,p.y,5,3);
          ret(g,'#f7ffff',l+j,p.y,4,1);
        }
      }
      if(p.cristal&&!p.pego)cristal(g,p.x,p.y-23,t);
    }
    const f=m.pisos.at(-1);
    portal(g,f.x,f.y,t,m.gemas===3,this.ilha);
    if(dados.amigo>=0&&!m.fim){
      const pet=this.amigo,alvo=Math.max(11,Math.min(388,b.x-b.dir*28));
      pet.x+=(alvo-pet.x)*Math.min(1,dt*5);pet.y+=(Math.max(14,b.y-37)-pet.y)*Math.min(1,dt*5);
      pintarAmigo(g,dados.amigo,pet.x,pet.y+Math.sin(t*4)*2,t);
    }
    if(!m.fim)robo(g,b.x,b.y,t,b.dir,b.chao<0,!!b.vx);
    for(let i=this.faiscas.length-1;i>=0;i--){
      const s=this.faiscas[i];s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=125*dt;s.vida-=dt;
      ret(g,s.cor,s.x,s.y,s.vida>.2?2:1,s.vida>.2?2:1);
      if(s.vida<=0)this.faiscas.splice(i,1);
    }
  }
}

// Pequenos companheiros animados, um por ilha concluída.
const amigos=[
  {nome:'Broto',cor:['#29b777','#8df18a','#f0ffb0'],arte:[
    '.......kkk.....','..kkk.khhk.....','..khhmkhmk.....','...kkkmkk......',
    '....kkkkkk.....','...khhhhllk....','..khhhlllllk...','.khhlklllkllk..',
    '.klllklllkllk..','kllrolllllrolk.','kmlmlllklllmkk.','.kkmllllllmk...',
    '...kmmmmmmk....','....kkkkkk.....']},
  {nome:'Faísca',cor:['#fa4a41','#ff973a','#fff279'],arte:[
    '........kk.....','.......klk.....','......khmk.....','..k..khhmkk....',
    '.klkkhhlmlk.k..','.kllhhlmlhkkk..','klllhllhhhlmk..','kmlhkhhhkhlmk..',
    'kmlhkhhhkhlmk..','kmlohhhhhholmk.','.kmlhhkhhlmk...',
    '.kkmllhllmkk...','...kmmllmmk....','....kkkkkk.....']},
  {nome:'Floco',cor:['#4272cc','#77ddfd','#f9ffff'],arte:[
    '..k.........k..','.klkk.....kklk.','.khlhkkkkkhlhk.','.khlllllhlllhk.',
    '.klhhhhllhhhlk.','kkhhkwhlhwkhhkk','klhhkkhhhkkhhlk','klhhhhaaahhhhlk',
    'kmloohhahooohlk','kmkllhhhhhllkmk','.kkmlhhhhhllkk.','...kmlhlhlmk...',
    '....kmmllmk....','.....kkkkk.....']},
  {nome:'Lume',cor:['#bb65ed','#ffca4a','#ffffac'],arte:[
    '.......k.......','......khk......','.....khlhk.....','.....khllk.....',
    '.kkkkhllhlkkkk.','khhhllllllhhhlk','.khllklllklllk.','..kllklllkllk..',
    '...krollllrok..','...klllkllmlk..','..khlllmllmlk..','..kllmkkkmmmk..',
    '.kmmkk...kkmmk.','.kkk.......kkk.']}
];
function pintarAmigo(g,i,x,y,t){
  const amigo=amigos[i];if(!amigo)return;
  const [m,l,h]=amigo.cor;
  const color={k:'#1b1240',r:'#f68dba',o:'#ff97a1',a:'#ffae2b',w:'#fff',m,l,h};
  const asa=Math.sin(t*10)>0;
  for(let lado of [-1,1]){
    g.save();g.translate(Math.round(x),Math.round(y));g.scale(lado,1);
    pixelArt(g,asa?['..kkkk','.kwhhk','kwhhk.','khhk..','.kk...']:['.kkk..','kwhhk.','kwhhhk','.kkkk.'],color,5,asa?-3:1);g.restore();
  }
  pixelArt(g,amigo.arte,color,x-7,y-7);
}
