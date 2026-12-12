# Brasa Burger — página de vendas e cardápio

![Rolagem da página: o burger em vista explodida acompanha a rolagem, do hero ao cardápio e ao fechamento](docs/screenshots/scroll.gif)

Página de vendas e cardápio de uma hamburgueria **fictícia**, feita como projeto de portfólio.
O conceito: **o burger se desmonta enquanto você rola**. Um vídeo em vista explodida acompanha a rolagem
quadro a quadro, e o cardápio leva a um pedido completo, da personalização à confirmação.

**Ver online:** https://patrickbrayam911.github.io/HAMBURGUERIA/

| Hero | Cardápio |
|---|---|
| ![Hero com o burger sobre a brasa e o botão Fazer meu pedido](docs/screenshots/hero.jpg) | ![Cardápio com abas e cartões de burgers com preço e botão Adicionar](docs/screenshots/cardapio.jpg) |
| **Monte do seu jeito** | **Manifesto** |
| ![Janela de personalização do produto com foto, descrição, preço e quantidade](docs/screenshots/produto.jpg) | ![Seção Manifesto sobre o burger em vista explodida](docs/screenshots/manifesto.jpg) |

![Versão mobile: hero, cardápio e fechamento](docs/screenshots/mobile.jpg)

## Destaques

- **Burger explodido na rolagem.** No desktop, o vídeo do burger em vista explodida fica no fundo e acompanha a rolagem quadro a quadro, nos dois sentidos. No celular em retrato, o vídeo não é carregado: entra uma foto de fundo e uma seção em que o burger montado se desfaz na vista explodida.
- **Cardápio com 19 itens** em 5 abas: burgers, combos, acompanhamentos, bebidas e sobremesas. Um indicador laranja desliza até a aba escolhida.
- **Pedido simulado, do começo ao fim:**
  - personalização do produto: ponto da carne, adicionais, ingredientes a retirar, observação e quantidade;
  - sacola salva no navegador, com cupons fictícios (`BRASA10` e `FRETEGRATIS`);
  - entrega ou retirada, com máscaras de telefone e CEP;
  - pagamento por Pix, cartão na entrega ou dinheiro;
  - confirmação do pedido com acompanhamento que avança sozinho.
- **Microanimações:** títulos revelados letra por letra (SplitText do React Bits), letras dos botões que rolam no hover, confirmação "Na sacola" ao adicionar um item e ícone da sacola que balança quando a quantidade muda. Tudo isso é desligado quando o sistema pede movimento reduzido.
- **Responsiva e acessível:** abas navegáveis pelo teclado, janelas com `<dialog>` nativo e foco preso, avisos com `aria-live` e respeito às áreas seguras da tela no celular.

## Stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [GSAP](https://gsap.com) e `@gsap/react` para o vídeo sincronizado à rolagem
- [React Bits](https://github.com/DavidHDev/react-bits): efeito SplitText (licença MIT)
- CSS puro, sem framework de estilos
- GitHub Pages (branch `gh-pages`)

## Rodando localmente

Requer Node.js 20.19 ou mais recente.

```bash
npm install
npm run dev       # http://localhost:5173/HAMBURGUERIA/ (também acessível pelo celular na mesma rede)
npm run build     # gera a versão de produção em dist/
npm run preview   # serve a versão de produção localmente
```

Em desenvolvimento, um seletor no rodapé troca os dados do cardápio para testar casos extremos (`?data=demo|worst|empty|one`). Ele não entra no build de produção.

Para publicar, o conteúdo de `dist/` vai para a raiz da branch `gh-pages`, com um arquivo `.nojekyll`.

## Estrutura

```
src/
├─ main.jsx           # página, vídeo sincronizado à rolagem e seções
├─ style.css          # estilos e tokens (cores, raios, easing)
├─ SplitText.jsx      # efeito do React Bits
├─ components/        # logo, cardápio, títulos animados, botões
├─ data/menu.js       # itens, preços e opções do cardápio
├─ order/             # sacola, personalização do produto e checkout
├─ dev/               # dados de teste (só em desenvolvimento)
└─ assets/            # vídeo reencodado, poster e fotos do cardápio
public/               # favicon e ícone
referencias/          # imagens originais usadas como base
prompt.md             # prompts usados para gerar as fotos do cardápio
```

## Créditos

Projeto de portfólio por **Patrick Borges**. A Brasa Burger não existe: produtos, preços, cupons e pedidos
são fictícios, e nada é cobrado nem enviado. Fotos do cardápio geradas com Leonardo AI.
