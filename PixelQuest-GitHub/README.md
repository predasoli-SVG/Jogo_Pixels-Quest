# Pixel Quest · Front-End

![Byte, o robô viajante, diante de uma ilha flutuante](assets/capa.png)

Byte precisa atravessar quatro ilhas flutuantes. Um erro no código apagou as pontes. Em cada fase, você escolhe peças de HTML, CSS ou JavaScript, observa o resultado em uma prévia e reconstrói o caminho até o portal.

## Como jogar

Abra `index.html` no navegador. O jogo funciona localmente, sem instalação, servidor ou dependências externas.

1. Use **Diagnóstico** para registrar, no mesmo dispositivo, o que a turma teve mais dificuldade de aprender.
2. Selecione **Jogar** para começar a aventura. Para escolher qualquer desafio, abra **Mapa de fases** e **Treino livre**.
3. Complete cada lacuna clicando nas peças ou usando as teclas `1`, `2` e `3`. Clique numa lacuna preenchida para alterar a resposta. Algumas tags usam a mesma peça na abertura e no fechamento.
4. Observe a prévia. Em algumas fases dá para clicar em um botão e verificar o efeito do código. Use **Dica** se precisar e pressione **Executar** para conferir.
5. Depois de acertar, colete os três cristais e entre no portal. Se cair, Byte volta ao último cristal. O piloto automático também pode fazer essa parte.

| Ação | Computador | Celular |
| --- | --- | --- |
| Andar | A e D ou setas laterais | Segure um botão de direção |
| Pular | Espaço, W ou seta para cima | Toque em Pular enquanto anda |
| Conferir a resposta | Executar ou Enter com o jogo em foco | Toque em Executar |
| Pausar | Esc ou botão de pausa | Botão de pausa |

## As quatro ilhas

| Fases | Ilha | Conceitos | Novidade da travessia |
| --- | --- | --- | --- |
| 01 a 05 | Ruínas do Céu | Títulos, links, texto alternativo, formulários e semântica | Saltos e pontos de retorno |
| 06 a 10 | Vale Solar | Seletores, contraste, modelo de caixa, posicionamento e cascata | Elevadores |
| 11 a 15 | Picos de Gelo | Flexbox, Grid, media queries e mobile first | Trampolins de gelo |
| 16 a 20 | Torre Lunar | Seleção de elementos, eventos, classes, condições e estado | Plataformas temporárias |

Cada ilha concluída libera um companheiro. Clique no placar dos cristais para escolher entre Broto, Faísca, Floco e Lume, ver o progresso e revisar os conteúdos que exigiram mais tentativas. A aventura vale até 60 cristais. Repetir uma fase não duplica os pontos.

## Uso em sala

O diagnóstico registra votos anônimos por assunto. Passe o mesmo dispositivo entre os colegas e peça um voto por pessoa. Os votos não são sincronizados entre dispositivos e o jogo não identifica participantes nem impede votos repetidos. Os resultados começam zerados. Para outra turma, use **Zerar votação**.

A aventura guarda o progresso, as preferências e a contagem de tentativas extras no armazenamento local do navegador. O treino livre preserva a campanha. No modo privado ou com armazenamento bloqueado, o navegador pode descartar os dados. O jogo não solicita contas nem envia respostas a servidores.

Consulte [o roteiro para apresentação](APRESENTACAO.md) e [as instruções de publicação](PUBLICAR.md).

## Organização do projeto

| Arquivo | Responsabilidade |
| --- | --- |
| `index.html` | Carrega os recursos e define a estrutura principal |
| `jogo.css` | Aparência, tipografia, animações e adaptação a telas pequenas |
| `js/arte.js` | Marca, ícones e efeitos de fundo |
| `js/fases.js` | Enunciados, lacunas, alternativas, dicas, explicações e correção |
| `js/previa.js` | Exemplos interativos em Shadow DOM, com simulações de larguras e de estados |
| `js/motor.js` | Física em passos de 1/120 s, desenho em Canvas, personagens e piloto automático |
| `js/jogo.js` | Menus, editor, controles, progresso, diagnóstico e áudio |
| `assets/` e `fontes/` | Ilustrações, símbolos e fontes locais |
| `testes/validar.cjs` | Verificações de conteúdo, recursos e simulação das travessias |

O editor trabalha com um conjunto limitado de peças por fase. A correção compara essas peças com a solução prevista. A prévia usa exemplos isolados e não executa código livre digitado pelo jogador.

Para rodar as verificações em um computador com Node.js, execute `node testes/validar.cjs` na raiz do projeto. O jogo em si exige apenas um navegador.

## Equipe de Programação Front-End

- Júlia Pardim Vieira
- Dafny Calvanese Siqueira
- Isabelli Santos Firmino
- Enzo Predasoli

Projeto escolar desenvolvido com apoio de IA na programação e nas ilustrações. O letreiro, a fonte Byte Arcade, os personagens em Canvas e a trilha sintetizada foram criados para o jogo. DM Sans e DM Mono são distribuídas com suas licenças na pasta `fontes`.
