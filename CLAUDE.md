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

