# Roteiro de apresentação do Pixel Quest

## Antes de apresentar

Abram **Diagnóstico** e passem o mesmo celular ou computador de mão em mão. Cada pessoa escolhe o tema que achou mais difícil de aprender. Confiram os totais em **Ver resultados**. Se mais de um dispositivo for usado, somem os votos de cada tema antes de comentar o resultado. Não contem o mesmo voto duas vezes.

## Demonstração de três minutos

**1. O problema · 30 segundos**

“Quando a gente está começando no Front-End, às vezes uma mudança de uma palavra já faz a tela inteira ficar diferente. A gente criou o Pixel Quest para poder testar essas mudanças e entender o resultado enquanto joga.”

Mostrem os votos reais e falem de um exemplo de dificuldade citado por um colega. Se ainda não houver respostas, façam a votação com quem estiver presente.

**2. O desafio · 1 minuto**

Entrem em **Mapa de fases**, ativem **Treino livre** e escolham uma fase que tenha relação com o resultado. Antes de selecionar a peça, peçam que a turma diga o que espera ver. Testem uma hipótese errada, usem **Executar** e leiam a explicação. Depois façam a correção.

| Se o tema escolhido for | Fase para demonstrar | O que mostrar |
| --- | --- | --- |
| HTML | 02 · Atalho para o portal | Compare `.portal` e `#portal` no destino do link. Escolha `href` e `#portal`, depois toque em Viajar. |
| CSS | 08 · A caixa que não cabe | Com `content-box`, o baú ocupa 192 px. Com `border-box`, a borda e o preenchimento entram nos 160 px. |
| Layout | 12 · Elevador polar | Selecione `column`, `center` e `flex-end`. Observe que o eixo principal se torna vertical. |
| JavaScript | 18 · Luz e sombra | Escolha `classList` e `add`. Pressione o interruptor duas vezes. Troque `add` por `toggle` e compare o segundo clique. |

**3. A travessia · 45 segundos**

“Depois que a gente acerta o código, as plataformas aparecem. Agora o Byte precisa pegar três cristais para abrir o portal.”

Façam um salto manual e liguem o piloto automático. Mostrem a explicação ao fim da fase. Expliquem que o treino livre ajuda a praticar um assunto específico e a aventura salva a evolução das 20 fases.

**4. Como funciona · 45 segundos**

“O HTML coloca os elementos na página. O CSS adapta a interface ao celular e ao computador. O JavaScript confere as peças, monta a prévia e controla o jogo. O Canvas desenha o personagem e as plataformas. O progresso fica salvo no navegador.”

Para mostrar o código, abram `js/fases.js` e localizem o título do desafio apresentado. Mostrem `tarefa`, `codigo`, `lacunas` e `licao`. Em `js/previa.js`, mostrem como a visualização muda. O arquivo `js/motor.js` reúne as regras de movimento e desenho.

## Para fechar

Perguntem à turma qual peça trocaram e por que ela mudou o resultado. Uma resposta com as próprias palavras é uma boa forma de conferir o que ficou claro.
