/* Arte vetorial do menu. Os glifos do título foram desenhados sobre uma malha de pixels. */
const titulo = () => {
  const glifos = {
    P:'M0 0H17V2H20V14H17V16H7V23H0Z M7 6V10H13V6Z',
    I:'M0 0H15V6H11V17H15V23H0V17H4V6H0Z',
    X:'M0 0H7V5H9V8H12V5H14V0H21V7H19V10H16V13H19V16H21V23H14V18H12V15H9V18H7V23H0V16H2V13H5V10H2V7H0Z',
    E:'M0 0H18V6H7V9H16V14H7V17H18V23H0Z',
    L:'M0 0H7V17H18V23H0Z',
    Q:'M3 0H18V2H21V19H19V21H23V26H15V23H3V21H0V2H3Z M7 6V17H10V14H14V6Z',
    U:'M0 0H7V17H13V0H20V21H17V23H3V21H0Z',
    S:'M3 0H20V6H7V9H17V11H20V21H17V23H0V17H13V14H3V12H0V2H3Z',
    T:'M0 0H21V6H14V23H7V6H0Z'
  };
  function linha(word,positions,y,cores) {
    const id = word.toLowerCase();
    const shape = [...word].map((l,i)=>`<path transform="translate(${positions[i]} 0)" d="${glifos[l]}"/>`).join('');
    return `<g transform="translate(0 ${y})" fill-rule="evenodd">
      <defs><g id="${id}">${shape}</g><clipPath id="recorte${id}" clip-rule="evenodd">${shape}</clipPath></defs>
      <g fill="#100c35" stroke="#100c35" stroke-width="4">
        <use href="#${id}" y="5"/><use href="#${id}" y="2"/><use href="#${id}"/>
      </g>
      <use href="#${id}" fill="${cores[5]}" y="4"/>
      <use href="#${id}" fill="${cores[4]}" y="2"/>
      <use href="#${id}" fill="${cores[3]}"/>
      <g clip-path="url(#recorte${id})">
        <use href="#${id}" fill="${cores[0]}" y="-1"/>
        <use href="#${id}" fill="${cores[1]}" y="1"/>
        <path fill="${cores[2]}" d="M0 13H128V25H0Z"/>
        <path fill="${cores[3]}" d="M0 20H128V28H0Z"/>
        <g stroke="${cores[0]}" stroke-width=".9" fill="none"><use href="#${id}" x=".4" y=".45"/></g>
        <g fill="#fff" opacity=".85">${positions.map(x=>`<path d="M${x+1} 1h3v1h-1v1h-2z"/>`).join('')}</g>
      </g>
    </g>`;
  }
  return `<svg class="logo" viewBox="0 0 120 64" shape-rendering="crispEdges" aria-label="Pixel Quest" role="img">
    ${linha('PIXEL',[8,31,49,73,94],3,['#ffffff','#fffefa','#d6f7ff','#9ed7ff','#477ce7','#363484'])}
    ${linha('QUEST',[4,28,51,72,95],30,['#fffea4','#ffe453','#ffbc22','#ff911e','#ed5610','#932855'])}
  </svg>`;
};
const desenhos = {
  som:'M2 9h4V7h3V5h3V3h2v18h-2v-2H9v-2H6v-2H2zM16 8h2v2h1v4h-1v2h-2zM19 4h2v2h2v3h1v6h-1v3h-2v2h-2v-3h2V7h-2z',
  mudo:'M1 9h4V7h3V5h3V3h2v18h-2v-2H8v-2H5v-2H1zM15 8h2v1h2v2h1V9h2V8h2v3h-2v2h2v3h-2v-1h-2v-2h-1v2h-2v1h-2v-3h2v-2h-2z',
  tela:'M2 2h8v3H5v5H2zM14 2h8v8h-3V5h-5zM2 14h3v5h5v3H2zM19 14h3v8h-8v-3h5z',
  reduzir:'M2 7h5V2h3v8H2zM14 2h3v5h5v3h-8zM2 14h8v8H7v-5H2zM14 14h8v3h-5v5h-3z',
  opcoes:'M9 1h6v3h3V3h2v2h2v3h-2v2h3v5h-3v2h2v2h-2v2h-3v-1h-2v3H9v-3H7v1H4v-2H2v-2h2v-2H1v-5h3V8H2V5h2V3h2v1h3zM10 7v2H8v6h2v2h4v-2h2V9h-2V7z',
  jogar:'M4 2h3v2h4v2h3v2h3v2h4v4h-4v2h-3v2h-3v2H7v2H4z',
  fechar:'M3 3h4v2h2v2h2v2h2V7h2V5h2V3h4v4h-2v2h-2v2h-2v2h2v2h2v2h2v4h-4v-2h-2v-2h-2v-2h-2v2H9v2H7v2H3v-4h2v-2h2v-2h2v-2H7V9H5V7H3z',
  casa:'M1 11h2V9h2V7h2V5h2V3h2V1h2v2h2v2h2V4h3v6h2v2h1v2h-3v8h-6v-7h-4v7H4v-8H1z',
  livro:'M1 4h8v1h2v1h2V5h2V4h8v16h-8v1H9v-1H1zM3 6v12h6v1h2V8H9V6zM15 6v2h-2v11h2v-1h6V6z',
  ajuda:'M6 2h12v2h3v2h2v12h-2v2h-3v2H6v-2H3v-2H1V6h2V4h3zM7 6v4h3V8h4v2h-2v2h-2v2h4v-2h3V6zM10 16v2h4v-2z',
  mapa:'M1 4h3V3h3V2h2v1h3v1h3v1h1V4h3V3h2V2h2v17h-2v1h-3v1h-3v-1h-3v-1H9v-1H8v1H5v1H3v1H1zM3 6v12h2v-1h2V5H5v1zM10 6v10h2v1h2V7h-2V6zM17 7v11h2v-1h2V6h-2v1z',
  tranca:'M7 2h10v2h2v6h2v12H3V10h2V4h2zM8 5v5h8V5zM10 13v3h1v3h2v-3h1v-3z',
  check:'M1 11h4v2h2v2h2v-2h2v-2h2V9h2V7h2V5h2V3h4v4h-2v2h-2v2h-2v2h-2v2h-2v2h-2v2H9v2H7v-2H5v-2H3v-2H1z',
  dica:'M8 1h8v2h3v3h2v6h-2v2h-2v4H7v-4H5v-2H3V6h2V3h3zM8 20h8v2h-2v1h-4v-1H8zM9 5v1H7v4h2V7h3V5z',
  codigo:'M1 10h2V8h2V6h3v3H6v2H4v2h2v2h2v3H5v-2H3v-2H1zM13 3h3v4h-2v5h-1v5h-1v4H9v-4h1v-5h1V7h2zM17 6h2v2h2v2h2v4h-2v2h-2v2h-3v-3h2v-2h2v-2h-2V9h-2V6z',
  olho:'M1 9h2V7h3V5h12v2h3v2h2v6h-2v2h-3v2H6v-2H3v-2H1zM4 10v4h2v2h4v-2H8v-4h2V8H6v2zM14 8v2h2v4h-2v2h4v-2h2v-4h-2V8z',
  controle:'M4 5h16v2h2v4h1v9h-5v-2h-2v-2H8v2H6v2H1v-9h1V7h2zM6 8v2H4v2h2v2h2v-2h2v-2H8V8zM17 8v2h2V8zM14 11v2h2v-2z',
  trofeu:'M5 2h14v2h4v8h-2v2h-4v2h-3v3h4v3H6v-3h4v-3H7v-2H3v-2H1V4h4zM3 6v5h2V6zM19 6v5h2V6z',
  refazer:'M1 3h3v4h2V5h2V3h9v2h3v3h2v9h-2v2h-3v2H7v-2H5v-2H3v-2h4v2h9v-2h2V9h-2V7H9v2H7v1h4v3H1z',
  pausa:'M4 3h6v18H4zM14 3h6v18h-6z',
  lista:'M3 3h4v4H3zM10 3h11v4H10zM3 10h4v4H3zM10 10h11v4H10zM3 17h4v4H3zM10 17h11v4H10z',
  pessoa:'M8 2h8v2h2v6h-2v2H8v-2H6V4h2zM5 14h14v2h3v6H2v-6h3z'
};
function icone(nome,cls='') {
  const especial = {
    gema:'<path fill="#130c44" d="M9 0h6v2h2v2h2v2h2v11h-2v2h-2v2h-2v2H9v-2H7v-2H5v-2H3V6h2V4h2V2h2z"/><path fill="#0089f9" d="M10 2h4v2h2v2h3v10h-3v2h-2v3h-4v-3H8v-2H5V7h2V5h3z"/><path fill="#2cf5ff" d="M10 2h4v3h2v2H8v8H5V7h2V5h3zM9 9h6v7h-2v3h-2v-3H9z"/><path fill="white" d="M10 4h3v2h-3zM6 7h3v4H6zM10 9h3v2h-3z"/>',
    coracao:'<path fill="#241234" d="M1 4h2V2h6v2h2v2h2V4h2V2h6v2h2v9h-2v2h-2v2h-2v2h-2v2h-2v2h-2v-2H9v-2H7v-2H5v-2H3v-2H1z"/><path fill="#ff3757" d="M3 5h2V4h4v2h2v2h2V6h2V4h5v2h1v6h-2v2h-2v2h-2v2h-2v2h-2v-2H9v-2H7v-2H5v-2H3z"/><path fill="#ffb4b2" d="M5 6h3v2H7v2H5z"/>',
    brilho:'<path fill="currentColor" d="M11 0h2v6h2v3h3v2h6v2h-6v2h-3v3h-2v6h-2v-6H9v-3H6v-2H0v-2h6V9h3V6h2z"/>'
  };
  return `<svg aria-hidden="true" class="ico ${cls}" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" shape-rendering="crispEdges">${especial[nome]||`<path d="${desenhos[nome]}"/>`}</svg>`;
}
function estrelas(n=40){
  let marcas='';
  for(let i=1;i<=n;i++)marcas+=`<i style="left:${(i*41.377)%100}%;top:${(i*19.54+i*i)%100}%;--t:${(i*1.31)%6+2}s;animation-delay:-${i*.89}s"></i>`;
  return `<div class="ceu" aria-hidden="true">${marcas}</div>`;
}
