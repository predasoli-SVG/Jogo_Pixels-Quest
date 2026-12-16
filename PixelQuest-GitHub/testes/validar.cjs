// Rode com node testes/validar.cjs. Só usa módulos nativos.
const assert=require('node:assert/strict');
const {existsSync,readFileSync}=require('node:fs');
const {join}=require('node:path');
const vm=require('node:vm');
const raiz=join(__dirname,'..',existsSync(join(__dirname,'../dist/index.html'))?'dist':'');
const ler=p=>readFileSync(join(raiz,p),'utf8');
const html=ler('index.html');
const css=ler('jogo.css');
const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
for(const src of scripts)new vm.Script(ler(src),{filename:src});
for(const [,p] of css.matchAll(/url\("([^"]+)"\)/g))assert.ok(existsSync(join(raiz,p)),p);
for(const [,p] of html.matchAll(/href="([^"]+)"/g))assert.ok(existsSync(join(raiz,p)),p);
assert.ok(existsSync(join(raiz,'assets/cristal.svg')));
const mundo=vm.runInNewContext(ler('js/fases.js')+'\n'+ler('js/motor.js')+'\n;({ilhas,fases,corrigir,passagens,Travessia,amigos})');
const {ilhas,fases,corrigir,passagens,Travessia,amigos}=mundo;
assert.equal(ilhas.length,4);
assert.equal(amigos.length,4);
assert.equal(fases.length,20);
assert.equal(passagens.length,20);
assert.equal(new Set(fases.map(f=>f.titulo)).size,20);
assert.equal(new Set(passagens.map(p=>p.join(','))).size,20);
let combinacoes=0,percursos=0;
for(const [id,f] of fases.entries()){
  assert.ok(f.tarefa&&f.dica&&f.licao&&f.titulo&&f.topico);
  const marcadores=[...f.codigo.matchAll(/@(\d+)/g)].map(r=>Number(r[1]));
  assert.equal(new Set(marcadores).size,f.lacunas.length);
  let possibilidades=[[]];
  f.lacunas.forEach((l,i)=>{
    assert.ok(marcadores.includes(i));
    assert.equal(new Set(l.opcoes).size,3);
    assert.ok(l.opcoes.includes(l.certa)&&l.pista);
    possibilidades=possibilidades.flatMap(ant=>l.opcoes.map(o=>[...ant,o]));
  });
  const aprovadas=possibilidades.filter(r=>corrigir(id,r)===-1);
  combinacoes+=possibilidades.length;
  assert.equal(aprovadas.length,1,'Cada desafio precisa ter uma solução válida.');
  assert.equal(corrigir(id,[]),0);
  if(id>=15){
    const js=f.codigo.replace(/@(\d)/g,(_,n)=>aprovadas[0][n]);
    new vm.Script(js);
  }
  // Varia a posição das plataformas e reproduz controles e piloto automático.
  for(let i=0;i<30;i++)for(const auto of [true,false]){
    const m=new Travessia(id);m.ativa=true;m.tempo=i*(auto?.2:.245);
    m.piloto(auto);
    assert.equal(m.pisos.filter(p=>p.cristal).length,3);
    for(let k=0;k<120*13&&!m.fim;k++){
      if(!auto){
        const b=m.byte;
        if(b.chao>=0&&m.pulso<=0&&b.chao<m.pisos.length-1)m.pular();
        const p=m.pisos[b.chao<0?(b.ultimo||0)+1:b.chao];
        m.mov.dir=p.x>b.x;m.mov.esq=p.x<b.x;
      }
      m.passo(1/120);
    }
    assert.ok(m.fim,'Travessia incompleta na fase '+(id+1));
    assert.equal(m.gemas,3);percursos++;
  }
}
const m=new Travessia(0);m.ativa=true;m.mov.dir=true;
for(let i=0;i<120*2;i++)m.passo(1/120);
assert.equal(m.gemas,0);assert.ok(!m.fim);
console.log('OK | '+fases.length+' fases | '+combinacoes+' combinações de respostas | '+percursos+' travessias | 4 companheiros');
