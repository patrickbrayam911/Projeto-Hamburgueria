# Brasa Burger · página de vendas e cardápio

Página de vendas e cardápio de uma hamburgueria fictícia, a **Brasa Burger Club**. É um projeto de estudo: marca, produtos, preços e pedidos são inventados, e nada é cobrado nem enviado.

**Ver online:** https://patrickbrayam911.github.io/Projeto-Hamburgueria/

## O que tem

- **Burger explodido na rolagem.** No desktop, o vídeo do burger em vista explodida fica no fundo e acompanha a rolagem quadro a quadro, nos dois sentidos. No celular em retrato, o vídeo não é carregado: entra uma foto de fundo e uma seção em que o burger montado se desfaz na vista explodida.
- **Cardápio com 19 itens** em 5 abas: burgers, combos, acompanhamentos, bebidas e sobremesas. Um indicador laranja desliza até a aba escolhida.
- **Pedido simulado, do começo ao fim:**
  - personalização do produto: ponto da carne, adicionais, ingredientes a retirar, observação e quantidade;
  - sacola salva no navegador, com cupons fictícios (`BRASA10` e `FRETEGRATIS`);
  - entrega ou retirada, com máscaras de telefone e CEP;
  - pagamento por Pix, cartão na entrega ou dinheiro;
  - confirmação do pedido com acompanhamento que avança sozinho.
- **Microanimações:**
  - títulos revelados letra por letra (SplitText do React Bits);
  - letras dos botões que rolam no hover;
  - confirmação "Na sacola" ao adicionar um item;
  - ícone da sacola que balança quando a quantidade muda.

  Tudo isso é desligado quando o sistema pede movimento reduzido.
- **Responsiva e acessível:**
  - abas navegáveis pelo teclado;
  - janelas com `<dialog>` nativo e foco preso;
  - avisos com `aria-live`;
  - respeito às áreas seguras da tela no celular.

## Tecnologias

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [GSAP](https://gsap.com) e `@gsap/react`
- [React Bits](https://github.com/DavidHDev/react-bits): efeito SplitText (licença MIT)
- CSS puro, sem framework de estilos
- Fotos do cardápio geradas com Leonardo AI

## Como rodar

Requer Node.js 20.19 ou mais recente.

```bash
npm install
npm run dev       # servidor de desenvolvimento (também acessível pelo celular na mesma rede)
npm run build     # gera a versão de produção em dist/
npm run preview   # serve a versão de produção localmente
```

O endereço local é `http://localhost:5173/Projeto-Hamburgueria/`. O caminho vem do `base` em `vite.config.js`, configurado para o GitHub Pages.

Em desenvolvimento, um seletor no rodapé troca os dados do cardápio para testar casos extremos (`?data=demo|worst|empty|one`). Ele não entra no build de produção.

## Estrutura

```
src/
  main.jsx            página, vídeo sincronizado à rolagem e seções
  style.css           estilos e tokens (cores, raios, easing)
  SplitText.jsx       efeito do React Bits
  components/         logo, cardápio, títulos animados, botões
  data/menu.js        itens, preços e opções do cardápio
  order/              sacola, personalização do produto e checkout
  dev/                dados de teste (só em desenvolvimento)
  assets/             vídeo reencodado, poster e fotos do cardápio
public/               favicon e ícone
referencias/          imagens originais usadas como base
prompt.md             prompts usados para gerar as fotos do cardápio
```

## Publicação no GitHub Pages

O site é servido pela branch `gh-pages`, que contém o conteúdo da pasta `dist/`. Para atualizar o site, gere o build com `npm run build` e publique o conteúdo de `dist/` nessa branch.

## Aviso

Projeto demonstrativo. A Brasa Burger não existe, e os produtos, preços, cupons e pedidos são fictícios.
