## PAGINA DE VENDAS
1 Me ajude a criar uma paginda de vendas + Cardapio para uma hamburgueria.
2 Pode me perguntar sobre esse projeto
3 Os dados tem que ser placebos por conta que seria somente um teste que estou fazendo.

## FERRAMENTA
1 Quero usar essa bliblioteca ( https://github.com/DavidHDev/react-bits.git )
2 Pode me perguntar sobre qual efeito vamos usar nessa pagina.

## REFERENCIA
1 Tem um video de um hamburguer com vista explodida 
2 Tem duas imagens de Hamburguer na pasta do projeto
3 Quero usar essas referencias para criar o site, mais um ponto que eu quero usar eles na animação ( Exemplo: Quando eu descer a pagina quero que o video do Hamburguer siga minha decida com a vista explodida, melhorando a experencia UX da pagina

## REGRA
1 depois de implementar a pagina quero que atualize esse CLAUDE.md com tudo que for feito
2 Organize esse projeto para subir no github, porem ão faça o git init.

## IMPLEMENTAÇÃO
- Aplicação React + Vite responsiva, com página de vendas e cardápio demonstrativo da marca fictícia Brasa Burger. Produtos e preços são fictícios; não há pedidos ou pagamentos.
- Apenas o vídeo original aparece no fundo fixo, sincronizado à rolagem total. O arquivo H.264 tem 10 segundos, 1280×720 e 24 quadros por segundo. A posição é arredondada aos quadros, com buscas sequenciais e atualização após cada busca; a fluidez real depende do navegador e da decodificação. Com movimento reduzido, permanece estático; em caso de erro, usa-se fundo escuro. As seções são transparentes, com cartões escuros translúcidos para legibilidade; as imagens do hero, cardápio e manifesto foram removidas.
- Tipografia ampliada e espaçamento ajustado; hero, títulos, cartões e manifesto centralizados com adaptações para telas menores.
- Efeito SplitText original da biblioteca React Bits, obtido em https://github.com/DavidHDev/react-bits/blob/main/src/content/TextAnimations/SplitText/SplitText.jsx (licença MIT do projeto React Bits). Utiliza GSAP e @gsap/react.
- `npm install` instala as dependências; `npm run dev` inicia o servidor; `npm run build` gera a versão de produção em `dist/`; `npm run preview` permite visualizá-la.
- `.gitignore` exclui dependências e arquivos gerados. Nenhum repositório Git foi inicializado.

## HISTÓRICO E ESTADO DA SESSÃO
- A primeira versão apresentava o vídeo em uma seção dedicada; após o feedback, ele passou para o fundo fixo da página e foi sincronizado à rolagem completa, inclusive no retorno.
- As seções receberam fundos transparentes e cartões escuros translúcidos para deixar o vídeo visível. Imagens dos produtos e do hero foram retiradas; os arquivos originais continuam na pasta do projeto.
- A tipografia foi ampliada e o conteúdo centralizado onde adequado. As buscas do vídeo foram ajustadas após relato de travamentos; o vídeo original tem 24 fps, mas a taxa percebida durante a rolagem depende da decodificação e do dispositivo.
- O build de produção foi validado e a renderização inicial verificada no navegador. A fluidez após a última otimização, o contraste visual em todos os quadros e o alinhamento responsivo ainda precisam de avaliação visual. Não há testes automatizados ou lint configurados.
- Servidor de desenvolvimento encerrado ao final da sessão. Para retomar localmente, execute `npm run dev -- --host 127.0.0.1` e abra o endereço informado no terminal.


## REVISÃO DE DESIGN (2026-12-07)
- Skills de design de https://github.com/emilkowalski/skills (MIT) instaladas em `~/.claude/skills/` (emil-design-eng, animate, review-animations etc.). Avaliação do design anterior: 6,5/10.
- Vídeo: o original tinha 1 único keyframe em 240 quadros, o que fazia cada busca para trás decodificar desde o início (causa dos travamentos). A página agora usa `src/assets/burger-scrub.mp4` (mesmo vídeo reencodado em H.264 com keyframe a cada 4 quadros, sem áudio, faststart, ~7,5 MB) e `src/assets/burger-poster.jpg` (primeiro quadro, usado como poster e fundo antes do carregamento). O `videohamburguer.mp4` original permanece na raiz. Comando usado: `ffmpeg -i videohamburguer.mp4 -an -c:v libx264 -preset slow -crf 23 -g 4 -keyint_min 4 -sc_threshold 0 -pix_fmt yuv420p -movflags +faststart src/assets/burger-scrub.mp4`.
- Scrub suavizado: o progresso do vídeo interpola em direção à rolagem (`SCRUB_SMOOTHING = 0.2` por quadro), arredondado a 24 fps, buscando apenas quando a busca anterior terminou.
- CSS reescrito do zero em `src/style.css` com tokens (cores, raio, easing `--ease-out: cubic-bezier(0.23,1,0.32,1)`), sem as camadas de override e regras mortas antigas.
- Legibilidade: vinheta radial no vídeo + classe `.scrim` (gradiente radial atrás dos blocos de texto) no lugar de text-shadow.
- Header fixo (sticky) translúcido com blur; navegação reduzida a Cardápio/Manifesto (âncora `#manifesto`).
- Botões: CTA principal laranja (`.button.primary`), secundário translúcido (`.button.ghost`); feedback `scale(0.97)` no `:active`; hovers só em dispositivos com mouse (`@media (hover: hover) and (pointer: fine)`).
- Cartões do cardápio alinhados à esquerda, preço com `tabular-nums` e botão "Quero esse" (leva ao aviso de demonstração).
- Ticker virou marquee CSS linear contínuo (pausado com movimento reduzido).
- Fontes carregadas por `<link>` com preconnect no `index.html`; adicionada Instrument Serif para os itálicos.
- Verificação: build ok e capturas em 1440×900 e 390×844 via Chromium headless. Fluidez do scrub ainda deve ser conferida em navegador real/dispositivo.
- Fotos de volta nos cartões do cardápio (proporção 4:3, `loading="lazy"`, dimensões fixas para evitar layout shift, zoom sutil de 1.04 no hover apenas com mouse). Arquivos em `src/assets/menu/burger-01.jpg`, `burger-02.jpg`, `burger-03.jpg` — **provisórios**, recortados de `hamburger.jpeg` e `vistaexplodida.jpeg` (nenhum mostra bacon ou burger vegetal). Para substituir, gerar no Leonardo AI com os prompts de `prompt.md` e salvar por cima com o mesmo nome.
- Fotos geradas no Leonardo AI aplicadas: `O Clássico.jpg` → `burger-01.jpg` e `Brasa Bacon.jpg` → `burger-02.jpg` (originais 1024×1024 na raiz, recortadas em 4:3 e redimensionadas para 1000×750). `Verde da Casa .jpg` veio como cópia idêntica de `Brasa Bacon.jpg` (mostra bacon), então `burger-03.jpg` segue provisório até ser gerada a imagem vegetariana com o prompt 03 de `prompt.md`.
- `Verde da Casa.jpg` (vegetariano correto) aplicado em `burger-03.jpg`, com recorte 4:3 em close (y=100) para manter o pão de cima inteiro. As três imagens do cardápio agora são definitivas.
- Originais do Leonardo AI (1024×1024) movidos para `referencias/`: `O Clássico.jpg`, `Brasa Bacon.jpg` e `Verde da Casa.jpg` (uma cópia duplicada do Brasa Bacon, enviada por engano, foi apagada). Referências originais (`hamburger.jpeg`, `vistaexplodida.jpeg`, `videohamburguer.mp4`) continuam na raiz.

## AUDITORIA COM AS SKILLS (2026-12-07)
- Rodadas: animation-performance, mobile-native, break-ui e review-animations (esta lida de `~/.claude/skills/review-animations/`).
- mobile-native aplicada: `viewport-fit=cover`, `theme-color` igual ao banner (#0e0e0c), `--gutter` respeita `env(safe-area-inset-*)`, tap highlight e `text-size-adjust` no `html`, fundo de vídeo com `height: 100lvh` (não redimensiona quando a barra do navegador recolhe), `user-select: none` no botão dos cartões.
- break-ui: seletor só de desenvolvimento no rodapé da tela (`?data=demo|worst|empty|one`), dados em `src/dev/menuFixtures.js`. Não entra no build de produção (verificado no `dist/`).
- Correções aplicadas após aprovação:
  - break-ui: preço numérico formatado com `Intl.NumberFormat` (BRL, ex.: "R$ 32,00"); imagem ausente ou com erro mostra fundo com ✳ (`CardImage` com `onError`); estado vazio do cardápio; grid `auto-fit` centralizado (1 ou 2 itens ficam no centro); descrição limitada a 3 linhas (texto completo no `title`); preço e botão não quebram linha e o rodapé do cartão faz wrap em 320px; nomes longos com `overflow-wrap: anywhere`.
  - Performance: `backdrop-filter` removido de cartões, botões e rodapé (redesenhavam a cada quadro do vídeo); no header, blur de 12px só em telas com mouse, sólido no celular. Suavização do scrub agora baseada em tempo (`SCRUB_TIME_CONSTANT = 75` ms), igual em 60 e 120 Hz.
  - Animação: zoom da foto do cartão no hover reduzido para 300 ms / `scale(1.03)`.
- Verificado com capturas nos modos demo/worst/empty/one em 1440 e 320 px; build ok. Pendente: testar fluidez e ajustes de mobile em celular real.
- Vídeo no celular: em telas em retrato (`orientation: portrait` e proporção até 4:5) o vídeo deixa de usar `cover` em tela cheia (o burger ficava com ~2x a largura da tela) e vira uma faixa central de `300vw` de largura (era 230vw; aumentado a pedido), com o burger ocupando ~160% da largura da tela e preenchendo o fundo atrás do texto, vinheta mais leve e bordas de cima/baixo dissolvidas no fundo escuro com `mask-image`. O poster passou a ser a variável CSS `--poster`. Desktop e paisagem continuam com `cover`.
- Carregamento no celular: iOS/alguns Android ignoram `preload="auto"`; o `ScrollBurger` faz um `play()`+`pause()` mudo ao montar (e de novo no primeiro `touchstart`, se bloqueado) para destravar o carregamento do vídeo.
- Palco do burger no celular (opção 1, 2026-12-07): em retrato, entre o hero e o ticker existe a seção `.burger-stage` (170svh, sem conteúdo além de uma legenda "A receita, camada por camada" no fim). O vídeo explode do quadro 0 ao último só durante hero + palco (`targetProgress` em `ScrollBurger` usa o fim do palco quando ele está visível); depois fica parado no último quadro e o conteúdo sobe por cima. Vídeo em retrato com `220vw` (burger explodido inteiro na altura, ~120% da largura). No desktop o palco tem `display: none` e o vídeo segue a página inteira; com movimento reduzido o palco também some. Verificado em 390×844: tempo do vídeo 0 → 3,5 → 7 → 10 s ao longo do palco e fixo em 10 s depois.
- Opção B no celular (2026-12-07; substitui a faixa de vídeo no fundo e o palco de 170svh descritos acima): em retrato (`PORTRAIT_QUERY` em `main.jsx`, detectado com `useMediaQuery`), o vídeo sai do fundo fixo e aparece inteiro, em 16:9 e sem cortes, num quadro de ponta a ponta (`.video-sticky` > `.video-frame`) preso logo abaixo do header (`top: var(--header-h)`, 76px no desktop e 68px até 560px). O hero e a legenda "A receita, camada por camada" (`.burger-stage`) rolam por baixo dele, com um degradê que esmaece o texto; tudo isso fica dentro de `.hero-stage`. O burger explode do quadro 0 ao último enquanto o quadro está preso, e no fim de `.hero-stage` o quadro solta e sobe com a página. No desktop e em paisagem, nada mudou: vídeo de fundo em tela cheia acompanhando a página inteira. Verificado em 390×844, com o tempo do vídeo indo de 0 a 3,5, 7 e 10 s durante o hero e fixo em 10 s depois.
- Celular sem vídeo (2026-12-07; substitui as tentativas anteriores de vídeo no celular: faixa no fundo, palco e quadro fixo, todas rejeitadas pelo usuário): em retrato (`PORTRAIT_QUERY` + `useMediaQuery` em `main.jsx`) o `<video>` não é renderizado, então os 7,5 MB não são baixados. No lugar:
  - `MobileBackground`: fundo fixo com `src/assets/mobile/burger-fundo.jpg`: a foto inteira de `hamburger.jpeg`, sem recorte (1400×781), exibida com 66% da altura da tela (`background-size: auto 66%`, burger com ~140% da largura), com bordas dissolvidas no fundo escuro por degradê. Antes era um recorte vertical em `cover`, com zoom demais.
  - `ExplodedView`: seção "A receita, camada por camada / Cada camada no seu lugar." logo após o hero, com foto de ponta a ponta. `montado.jpg` (de `hamburger.jpeg`) se desfaz em `explodido.jpg` (de `vistaexplodida.jpeg`, mesmo recorte, 1000×904) conforme a seção sobe na tela, só com opacidade escrita direto no estilo, sem re-render. Com movimento reduzido mostra direto a vista explodida.
  - Desktop e paisagem continuam com o vídeo de fundo sincronizado à rolagem. Verificado em 390×844 (sem `<video>`, transição 0 → 0,4 → 1) e 1440×900 (vídeo presente, sem a seção).

## ESTADO PARA RETOMAR (2026-12-07)
- (Atualizado em 2026-12-08) `redesign-mobile` foi juntada à `main` e enviada ao GitHub. Ver "PUBLICAÇÃO" no fim do arquivo.
- Servidor de desenvolvimento encerrado. Para retomar: `npm run dev` (abre em 0.0.0.0, acessível pelo celular na mesma rede pelo endereço "Network").
- Pendente: validar o layout do celular (foto de fundo com 66% da altura + seção da vista explodida) em aparelho real.

## IDENTIDADE + SISTEMA DE PEDIDOS (2026-12-08)
- **Fontes**: Space Grotesk/DM Sans/Instrument Serif saíram. Títulos em **Big Shoulders Display** (800/900, condensada, caixa alta, estilo letreiro de chapa) e texto em **Archivo**. Destaques dos títulos em laranja (`.reveal-title .accent`) no lugar do itálico serifado.
- **Logo e favicon**: `BrasaMark` em `src/components/Brand.jsx`, um burger em camadas separadas (pães laranja, queijo e carne creme) que remete à vista explodida. Com mouse, as camadas se afastam no hover do logo. Favicon em `public/favicon.svg` (versão simplificada sobre fundo escuro) e `public/apple-touch-icon.png` (180 px, gerado do SVG).
- **Animação de letras**: `RevealTitle` (`src/components/RevealTitle.jsx`) usa o SplitText do React Bits para revelar letra por letra os títulos de seção ao entrarem na tela (cardápio, vista explodida, manifesto e fechamento). O hero continua palavra por palavra. Sem máscara e com `overflow: visible`, porque o line-height < 1 cortava os acentos das maiúsculas ("CARDÁPIO").
- **Cardápio** (`src/data/menu.js`): 19 itens em 5 categorias (6 burgers, 2 combos, 4 acompanhamentos, 4 bebidas e 3 sobremesas), com abas sticky (`Menu.jsx`, tabs com navegação por setas). Os cartões entram em cascata curta ao trocar de aba. As fotos são lidas com `import.meta.glob`: item sem arquivo mostra o ícone da categoria (`CardImage`). Os prompts das 16 fotos faltantes estão em `prompt.md`, com o nome de arquivo de cada uma.
- **Sistema de pedidos** (`src/order/`, tudo simulado, nada sai do navegador):
  - `cart.jsx`: contexto da sacola (useReducer + localStorage `brasa-cart-v1`), preço com adicionais, itens iguais agrupados, cupons fictícios `BRASA10` (10%) e `FRETEGRATIS`, taxa de entrega R$ 6,90.
  - `ProductDialog.jsx`: personalização (ponto da carne, adicionais com limite, remover ingredientes, observação e quantidade).
  - `CartDrawer.jsx`: Sacola → Entrega (entrega ou retirada, máscaras de telefone e CEP, CEP preenche um endereço fictício e validação com foco no primeiro erro) → Pagamento (Pix, cartão na entrega ou dinheiro com troco; sem campos de cartão) → Pedido confirmado, com número e acompanhamento que avança sozinho a cada 5 s.
  - `Sheet.jsx`: `<dialog>` nativo (foco preso, Esc, clique fora) com entrada e saída animadas. No desktop, a janela do produto fica centralizada e a sacola é um drawer à direita; até 640 px, ambos viram bottom sheet.
  - Header com botão "Sacola" e contador que pula a cada item; no celular, barra flutuante "Ver sacola" quando há itens. Estilos em `src/order/order.css`.
- **Correção**: o `.scrim::before` passava das bordas e deixava a página com 429 px numa tela de 390 px (o celular dava zoom out). Resolvido com `main { overflow-x: clip }`.
- Verificado com Playwright (o `playwright-core` de outro projeto, fora deste repositório): fluxo completo em 1440×900 e 390×844 sem erros no console; pior caso (`?data=worst`) em 320 px sem estouro horizontal; build ok.
- Pendente: validar no celular real.
- Ajuste no celular (2026-12-08): menos espaço vertical entre as seções em telas até 560 px (hero sem altura mínima, cardápio 64/48 px, manifesto 48 px, fechamento 40/64 px). Os 96–144 px somados deixavam telas inteiras só com o fundo. Os títulos com `RevealTitle` agora começam a animar assim que entram na tela (`threshold 0.08`, sem rootMargin); antes ficavam invisíveis no último quarto da tela e pareciam um buraco.
- `prompt.md` reorganizado como guia: tabela de status das 19 fotos (3 prontas e 16 a gerar), configuração do Leonardo (Style Reference = `burger-01.jpg`), prompts por categoria, prompt negativo e duas formas de aplicar as fotos (mandar para `referencias/` e eu recorto, ou salvar direto em `src/assets/menu/`).
- Fotos do cardápio completas (2026-12-08): as 16 imagens geradas no Leonardo AI (1024×1024, originais em `referencias/`) foram recortadas em 4:3 e redimensionadas para 1000×750 em `src/assets/menu/`, com os nomes da tabela de `prompt.md`. O recorte vertical foi ajustado por foto para não cortar o essencial: centro (y=128) na maioria; y=120 no Duplo Smash; y=100 na Batata Cheddar & Bacon (fio de queijo) e no Milkshake (canudo e chantilly); y=60 na Limonada; y=30 na Água (tampa da garrafa). Comando: `ffmpeg -i entrada.jpg -vf "crop=1024:768:0:Y,scale=1000:750" -q:v 4 saida.jpg`. Verificado: as 19 fotos carregam nas 5 abas, sem nenhum ícone provisório e sem erros no console; build ok.

## BOTÕES E MICROANIMAÇÕES (2026-12-08)
- `RollText` (`src/components/RollText.jsx`): no hover (só com mouse), as letras do botão sobem uma a uma e uma cópia entra por baixo (460 ms, 12 ms entre letras). O leitor de tela recebe o texto inteiro uma vez (`sr-only`); as letras ficam com `aria-hidden`. Usado nos CTAs do hero, do manifesto e do fechamento, no "Adicionar" dos cartões e do produto e em "Continuar", "Ir para o pagamento" e "Fazer pedido".
- Seta ↗ dos CTAs: no hover sai pelo canto de cima e volta pelo de baixo (`arrow-loop`). A seta → das etapas da sacola anda 4 px. O botão laranja ganha um brilho de brasa (sombra) no hover.
- Abas do cardápio: o fundo laranja virou um indicador único que desliza até a aba escolhida (`.menu-tabs::before`, posição em `--pill-x`/`--pill-w` medida em `Menu.jsx` com `ResizeObserver`). No celular, a lista rola sozinha para centralizar a aba. Pressionar uma aba dá `scale(0.96)`.
- Cartões: o "+" gira 90° no hover. Depois de adicionar um item, o botão do cartão fica laranja com um ✓ desenhado e "Na sacola" por 1,8 s; um aviso `aria-live` anuncia "X adicionado à sacola".
- Sacola do header: o ícone afunda, pula e balança quando a quantidade muda (não anima ao abrir a página com sacola salva).
- Janela do produto: o número da quantidade entra de baixo ao somar e de cima ao tirar; os botões −/+ encolhem ao toque; marcar uma opção dá um "estalo" no controle e a linha encolhe levemente ao toque.
- Tudo desligado com `prefers-reduced-motion`. Verificado com Playwright em 1440×900 e 390×844 (indicador alinhado à aba, estado "Na sacola" e volta, sem erros no console, sem estouro horizontal); build ok.

## ABAS DO CARDÁPIO (2026-12-08)
- As abas ficavam presas (sticky) por cima dos cartões ao rolar, e o topo deles ("DA CASA", "Nº 18") aparecia dos lados da barra. Tentamos uma faixa escura de ponta a ponta atrás delas, mas o usuário não gostou da faixa preta. Solução final: as abas ficam no fluxo normal da página (`.menu-tabs-bar`, sem sticky e sem fundo), logo acima do grid, então nunca passam por cima dos cartões. Verificado em 1440 e 390 px; build ok.

## PUBLICAÇÃO (2026-12-08)
- `README.md` criado (descrição, funcionalidades, tecnologias, como rodar, estrutura e publicação).
- `redesign-mobile` juntada à `main` (fast-forward) e enviada para `origin` (https://github.com/patrickbrayam911/Projeto-Hamburgueria, público).
- O GitHub bloqueia push com o e-mail pessoal (privacidade de e-mail ativada na conta). Os commits ainda não enviados foram reescritos com o e-mail noreply do GitHub, que ficou configurado só neste repositório (`git config user.email`). Use sempre esse e-mail nos commits daqui.
- Site atualizado: https://patrickbrayam911.github.io/Projeto-Hamburgueria/. Ele é servido pela branch `gh-pages` com o conteúdo de `dist/` e um `.nojekyll`. Para publicar de novo: `npm run build`, depois copiar `dist/` para um worktree da `gh-pages`, fazer o commit e enviar com `git push origin HEAD:gh-pages`.
- Validado pelo usuário no celular real em 2026-12-08, no site publicado: funcionou. Isso resolve os itens "Pendente: validar no celular real" das seções anteriores.
