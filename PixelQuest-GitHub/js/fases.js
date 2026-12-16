'use strict';
// Cada @n representa uma lacuna. Marcas repetidas compartilham o mesmo valor.
const ilhas=[
  {nome:'Ruínas do Céu',tema:'HTML',assunto:'HTML e acessibilidade',cor:'#60f2cd'},
  {nome:'Vale Solar',tema:'CSS',assunto:'Estilos, seletores e caixas',cor:'#ffb17b'},
  {nome:'Picos de Gelo',tema:'Layout',assunto:'Flexbox, Grid e responsividade',cor:'#79deff'},
  {nome:'Torre Lunar',tema:'JavaScript',assunto:'JavaScript, DOM e eventos',cor:'#dcacff'}
];
function lacuna(certa,a,b,pista){return {certa,opcoes:[certa,a,b],pista}}
const fases=[
  {
    titulo:'A primeira placa',
    tarefa:'O vento apagou a placa de Byte. Marque “Ilha do Céu” como o título principal da página.',
    codigo:'<@0>Ilha do Céu</@0>',
    lacunas:[lacuna('h1','p','h3','O parágrafo usa p. Os títulos vão de h1 a h6, começando pelo nível mais alto.')],
    dica:'O número na tag indica o nível do título. Procure o primeiro nível.',
    licao:'A tag <h1> identifica o título principal. A hierarquia dos títulos ajuda pessoas que usam leitores de tela a navegar pela página.',
    topico:'Títulos'
  },{
    titulo:'Atalho para o portal',
    tarefa:'Crie um link que leve à seção com id="portal" na mesma página.',
    codigo:'<a @0="@1">Viajar</a>\n<section id="portal">Portal</section>',
    lacunas:[lacuna('href','src','alt','A tag a guarda o destino no atributo href. src traz um recurso, como uma imagem.'),lacuna('#portal','.portal','portal.html','Um ponto inicia um seletor de classe. Para apontar ao id na página, comece o endereço com #.')],
    dica:'Combine o atributo de destino do link com um fragmento iniciado por #.',
    licao:'O endereço href="#portal" faz o navegador procurar um elemento com id="portal" no documento atual.',
    topico:'Links internos'
  },{
    titulo:'Um cristal invisível',
    tarefa:'A imagem avisa que há um cristal azul. Escolha o atributo de texto alternativo e descreva essa informação.',
    codigo:'<img src="assets/cristal.svg"\n     @0="@1">',
    lacunas:[lacuna('alt','title','class','title pode exibir uma dica. O texto alternativo que substitui uma imagem fica no atributo alt.'),lacuna('Cristal azul','Foto','cristal.svg','A alternativa precisa dizer qual é o objeto e sua cor. O nome do arquivo não comunica isso.')],
    dica:'Pense no que uma pessoa precisa saber se a imagem não carregar.',
    licao:'O alt comunica a informação de uma imagem. Quando a imagem é só enfeite, alt="" evita uma leitura desnecessária.',
    topico:'Acessibilidade'
  },{
    titulo:'Correio das nuvens',
    tarefa:'Ligue o rótulo “E-mail” ao campo e faça o navegador verificar o formato do endereço.',
    codigo:'<label for="@0">E-mail</label>\n<input id="contato"\n       type="@1" required>',
    lacunas:[lacuna('contato','email','#contato','O atributo for repete o valor do id do campo, sem #.'),lacuna('email','text','number','O tipo text aceita qualquer texto. Para validar a forma de um endereço eletrônico, existe um tipo específico.')],
    dica:'O for do rótulo deve ser idêntico ao id do campo. Use o tipo de entrada para e-mail.',
    licao:'Ao clicar em um label associado, o foco vai para o campo. type="email" testa o formato e required torna o preenchimento obrigatório.',
    topico:'Formulários'
  },{
    titulo:'Guardião das ruínas',
    tarefa:'Repare três peças do portal. Identifique a navegação, o conteúdo principal e o controle que executa a ação de abrir.',
    codigo:'<@0><a href="#fim">Mapa</a></@0>\n<@1 id="fim">\n  <@2>Abrir</@2>\n</@1>',
    lacunas:[lacuna('nav','aside','footer','A área com os links principais de navegação usa a tag nav.'),lacuna('main','div','header','Uma div é genérica. Use a tag que indica a região principal do documento.'),lacuna('button','span','p','A ação precisa de um botão nativo que também funcione pelo teclado.')],
    dica:'Escolha uma tag pelo papel de cada peça. Um menu, a área principal e um botão têm funções diferentes.',
    licao:'A semântica comunica a estrutura da página. nav reúne links de navegação, main marca o conteúdo central e button representa uma ação.',
    topico:'HTML semântico'
  },{
    titulo:'Uma flor diferente',
    tarefa:'As três flores têm a classe flor. Só a do meio tem id="sol". Deixe apenas essa flor dourada.',
    codigo:'@0 {\n  color: gold;\n}',
    lacunas:[lacuna('#sol','.flor','sol','A classe .flor seleciona as três. O seletor sol procura uma tag. Para escolher um id, use #.')],
    dica:'Um id deve ser único na página. Escreva uma cerquilha antes do valor.',
    licao:'O seletor #sol encontra um id. Já .flor encontra todos os elementos que compartilham a classe flor.',
    topico:'Seletores'
  },{
    titulo:'Sinal na tempestade',
    tarefa:'O letreiro está apagado. Pinte só o texto de branco e mantenha o fundo azul-escuro.',
    codigo:'.sinal {\n  background: navy;\n  @0: @1;\n}',
    lacunas:[lacuna('color','background','border-color','background muda o fundo e border-color muda a borda. A cor do texto é definida por color.'),lacuna('white','navy','transparent','O texto precisa se destacar no azul-escuro. Use o nome em inglês da cor branca.')],
    dica:'Para o primeiro plano, a propriedade tem apenas uma palavra. A cor de fundo já está definida.',
    licao:'color altera a cor do texto. Um contraste forte entre texto e fundo facilita a leitura.',
    topico:'Cor e contraste'
  },{
    titulo:'A caixa que não cabe',
    tarefa:'O baú já tem 160 px de largura. Inclua o espaço interno e as bordas nesses 160 px, sem mudar o width.',
    codigo:'.bau {\n  width: 160px;\n  padding: 12px;\n  border: 4px solid;\n  box-sizing: @0;\n}',
    lacunas:[lacuna('border-box','content-box','initial','Com content-box, o cálculo fica 160 + 24 + 8 = 192 px. O valor inicial também é content-box.')],
    dica:'O tamanho precisa incluir a borda. Procure o valor que leva a palavra border.',
    licao:'Com border-box, padding e borda entram na largura declarada. A margem continua do lado de fora.',
    topico:'Box model'
  },{
    titulo:'O selo do viajante',
    tarefa:'Prenda a estrela no canto superior direito do cartão. Ela deve sair do fluxo e usar o cartão como referência.',
    codigo:'.cartao { position: @0; }\n.selo {\n  position: @1;\n  top: 0;\n  right: 0;\n}',
    lacunas:[lacuna('relative','static','initial','static é o padrão e não cria a referência de posicionamento desejada. Use relative no cartão.'),lacuna('absolute','relative','static','O selo precisa sair do fluxo. O posicionamento absoluto permite usar top e right em relação ao cartão.')],
    dica:'Dê uma posição relativa ao cartão e uma posição absoluta à estrela.',
    licao:'Um elemento absolute usa como referência o ancestral mais próximo que estabelece seu bloco de posicionamento. Aqui é o cartão com position: relative.',
    topico:'Posicionamento'
  },{
    titulo:'Disputa de estilos',
    tarefa:'O cristal tem id="rubi" e class="gema". Faça o dourado vencer a regra roxa sem usar !important.',
    codigo:'#rubi { color: violet; }\n.gema { color: cyan; }\n@0 { color: gold; }',
    lacunas:[lacuna('#rubi','.gema','span','A regra do id tem mais especificidade que uma classe ou uma tag. Iguale a especificidade para vencer pela ordem.')],
    dica:'Na mesma origem e camada, regras com a mesma especificidade são decididas pela ordem em que aparecem.',
    licao:'O id tem mais especificidade que uma classe. Com dois seletores #rubi equivalentes, vence o que aparece por último.',
    topico:'Cascata e especificidade'
  },{
    titulo:'Desembarque no gelo',
    tarefa:'Ative o Flexbox no cais e leve os três blocos juntos para o fim da linha, à direita.',
    codigo:'.cais {\n  display: @0;\n  justify-content: @1;\n}',
    lacunas:[lacuna('flex','block','inline','A propriedade display precisa criar um contêiner flexível para organizar seus filhos em linha.'),lacuna('flex-end','space-between','center','space-between separa os blocos e center centraliza. Alinhe o grupo no fim do eixo principal.')],
    dica:'Use flex e procure o valor de alinhamento que termina com end.',
    licao:'Em uma linha flexível da esquerda para a direita, justify-content: flex-end agrupa os itens à direita.',
    topico:'Flexbox'
  },{
    titulo:'Elevador polar',
    tarefa:'Empilhe os blocos em uma coluna, centralize o grupo na vertical e encoste tudo à direita.',
    codigo:'.torre {\n  display: flex;\n  flex-direction: @0;\n  justify-content: @1;\n  align-items: @2;\n}',
    lacunas:[lacuna('column','row','row-reverse','row forma uma linha. column coloca os itens de cima para baixo.'),lacuna('center','flex-start','flex-end','Na coluna, o eixo principal é vertical. É nele que o grupo deve ficar no centro.'),lacuna('flex-end','center','flex-start','O eixo transversal agora é horizontal. Seu fim fica à direita neste exemplo.')],
    dica:'Ao mudar para column, justify-content controla a altura e align-items controla a posição horizontal.',
    licao:'O eixo principal depende de flex-direction. Em column, justify-content atua na vertical e align-items atua na horizontal neste layout.',
    topico:'Eixos do Flexbox'
  },{
    titulo:'Ponte de seis peças',
    tarefa:'Use CSS Grid para dividir seis blocos em três colunas iguais, com 8 px de espaço entre eles.',
    codigo:'.ponte {\n  display: grid;\n  grid-template-columns:\n    repeat(@0, 1fr);\n  @1: 8px;\n}',
    lacunas:[lacuna('3','2','6','O primeiro argumento de repeat indica quantas colunas criar. São três colunas e duas linhas.'),lacuna('gap','margin','padding','margin e padding criam espaços em torno da caixa ou do conteúdo. A distância entre trilhas é o gap.')],
    dica:'Cada 1fr recebe uma fração do espaço disponível. Repita essa medida três vezes e use o espaçamento entre trilhas.',
    licao:'repeat(3, 1fr) cria três colunas com a mesma fração de espaço livre. O gap separa as células sem criar uma borda externa.',
    topico:'CSS Grid'
  },{
    titulo:'A bússola de bolso',
    tarefa:'Exiba a palavra “Mapa” apenas em telas com até 600 px de largura, incluindo exatamente 600 px.',
    codigo:'.mapa { display: none; }\n@media (@0: 600px) {\n  .mapa { display: @1; }\n}',
    lacunas:[lacuna('max-width','min-width','width','min-width vale a partir do limite e width testa o valor exato. Para incluir larguras menores, use um máximo.'),lacuna('block','none','hidden','none esconde o elemento. hidden não é um valor de display. Use block para exibir a palavra.')],
    dica:'Uma largura máxima inclui o valor limite e todos os tamanhos menores. Troque o display dentro da regra.',
    licao:'@media (max-width: 600px) aplica os estilos quando a área visível do navegador tem 600 pixels CSS ou menos.',
    topico:'Media queries'
  },{
    titulo:'Fortaleza adaptável',
    tarefa:'Comece com uma coluna no celular. A partir de 768 px, mostre três colunas de mesma largura.',
    codigo:'.base { display: grid;\n  grid-template-columns: @0;\n}\n@media (@1: 768px) {\n  .base { grid-template-columns:\n    repeat(@2, 1fr); }\n}',
    lacunas:[lacuna('1fr','1fr 1fr','3px','A regra inicial deve ocupar a largura disponível com uma única coluna flexível.'),lacuna('min-width','max-width','height','O layout maior deve valer a partir de 768 px de largura. Esse número é um mínimo.'),lacuna('3','1','2','Na tela maior, repita a medida 1fr três vezes.')],
    dica:'Mobile first começa no celular. Defina a base e aumente o número de colunas a partir de uma largura mínima.',
    licao:'O layout mobile first começa simples. min-width acrescenta novas regras quando há espaço para mais colunas.',
    topico:'Mobile first'
  },{
    titulo:'Mensagem da Lua',
    tarefa:'Encontre o elemento com id="aviso" e troque o texto dele por “Lua cheia”.',
    codigo:'const placa = document\n  .querySelector("@0");\nplaca.@1 = "Lua cheia";',
    lacunas:[lacuna('#aviso','aviso','.aviso','querySelector aceita seletores CSS. Um id começa com #.'),lacuna('textContent','value','title','O conteúdo de texto de uma placa é definido por textContent. title define uma dica e value é comum em campos.')],
    dica:'Use um seletor de id. Depois, atribua o novo texto à propriedade de conteúdo textual.',
    licao:'querySelector devolve o primeiro elemento que corresponde ao seletor. textContent troca seu conteúdo por texto simples.',
    topico:'DOM'
  },{
    titulo:'O sino da torre',
    tarefa:'Faça o botão tocar o sino a cada clique. Passe a função tocar para que ela seja chamada só no evento.',
    codigo:'botao.addEventListener(\n  "@0", @1\n);',
    lacunas:[lacuna('click','mouseenter','keydown','O evento de ativação de um botão por clique é click. mouseenter dispara na entrada do ponteiro.'),lacuna('tocar','tocar()','"tocar"','Sem parênteses, tocar é a função. Com parênteses, você a chama na hora. Uma string é apenas texto.')],
    dica:'O primeiro argumento é o nome do evento. O segundo é a função que o navegador deve chamar depois.',
    licao:'addEventListener("click", tocar) registra a função. O navegador a chama quando o evento acontece, inclusive na ativação do botão pelo teclado.',
    topico:'Eventos'
  },{
    titulo:'Luz e sombra',
    tarefa:'Faça o mesmo botão acender e apagar a lâmpada, alternando a classe acesa a cada clique.',
    codigo:'botao.addEventListener("click", () => {\n  luz.@0.@1("acesa");\n});',
    lacunas:[lacuna('classList','className','style','className é texto e style expõe estilos em linha. A lista de classes do elemento é classList.'),lacuna('toggle','add','remove','add só inclui e remove só retira. Para inverter o estado atual, use toggle.')],
    dica:'A lista de classes tem um método que adiciona uma classe ausente e remove uma presente.',
    licao:'classList.toggle("acesa") troca o estado de uma classe. O JavaScript altera o estado e o CSS cuida da aparência.',
    topico:'Classes e estado'
  },{
    titulo:'Contador de energia',
    tarefa:'Comece com zero. Some um ponto por clique e libere o portal a partir de três pontos, inclusive depois do quarto.',
    codigo:'let energia = 0;\nfunction coletar() {\n  energia @0 1;\n  if (energia @1 3) {\n    abrir();\n  } else { fechar(); }\n}',
    lacunas:[lacuna('+=','=','-=','O sinal de igual sozinho substitui o valor. O operador += soma e guarda o resultado.'),lacuna('>=','===','>','A igualdade só vale no terceiro ponto. É preciso incluir três e todos os valores maiores.')],
    dica:'Use um operador de soma com atribuição. Compare o valor atualizado com o mínimo de três.',
    licao:'energia += 1 acumula pontos. A condição energia >= 3 permanece verdadeira mesmo se a pessoa continuar clicando.',
    topico:'Estado e condições'
  },{
    titulo:'O último portal',
    tarefa:'Conecte o botão de id="chave" ao portal. Um clique deve adicionar a classe ativo e os próximos cliques devem mantê-la.',
    codigo:'const chave = document\n  .querySelector("@0");\nchave.addEventListener("@1", () => {\n  portal.classList.@2("ativo");\n});',
    lacunas:[lacuna('#chave','.chave','chave','Use o seletor CSS que aponta para o id do botão.'),lacuna('click','input','mouseover','O portal precisa responder ao clique, sem depender de passar o mouse ou editar um campo.'),lacuna('add','toggle','remove','toggle desligaria o portal no segundo clique. Use o método que apenas adiciona a classe.')],
    dica:'Combine o seletor de id, o evento de clique e o método que mantém a classe mesmo ao se repetir.',
    licao:'Você combinou HTML, CSS e JavaScript. O botão recebe o clique, o código adiciona uma classe e o estilo mostra o portal ativo.',
    topico:'Integração do DOM'
  }
];
function corrigir(indice,respostas) {
  return fases[indice].lacunas.findIndex((l,i)=>respostas[i]!==l.certa);
}
