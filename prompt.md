# Fotos do cardápio: prompts para o Leonardo AI

Todas as fotos precisam parecer **da mesma sessão de fotos** das que já estão no site: produto centralizado, grelha de ferro com chamas e brasas desfocadas ao fundo, fundo escuro e luz quente e dramática.

## O que falta gerar (16 fotos)

Marque conforme for gerando. Salve cada foto com o **nome exato** da coluna "Arquivo".

| ✓ | Nº | Item | Arquivo |
| --- | --- | --- | --- |
| ✅ | 01 | O Clássico | `burger-01.jpg` |
| ✅ | 02 | Brasa Bacon | `burger-02.jpg` |
| ✅ | 03 | Verde da Casa | `burger-03.jpg` |
| ⬜ | 04 | Duplo Smash | `burger-04.jpg` |
| ⬜ | 05 | Brasa Picante | `burger-05.jpg` |
| ⬜ | 06 | Chicken Brasa | `burger-06.jpg` |
| ⬜ | 07 | Combo Clássico | `combo-01.jpg` |
| ⬜ | 08 | Combo Dupla | `combo-02.jpg` |
| ⬜ | 09 | Batata Rústica | `acomp-01.jpg` |
| ⬜ | 10 | Batata Cheddar & Bacon | `acomp-02.jpg` |
| ⬜ | 11 | Onion Rings | `acomp-03.jpg` |
| ⬜ | 12 | Nuggets da Casa | `acomp-04.jpg` |
| ⬜ | 13 | Refrigerante lata | `bebida-01.jpg` |
| ⬜ | 14 | Limonada da Casa | `bebida-02.jpg` |
| ⬜ | 15 | Milkshake | `bebida-03.jpg` |
| ⬜ | 16 | Água mineral | `bebida-04.jpg` |
| ⬜ | 17 | Brownie na Brasa | `sobremesa-01.jpg` |
| ⬜ | 18 | Churros | `sobremesa-02.jpg` |
| ⬜ | 19 | Cookie Gigante | `sobremesa-03.jpg` |

Os itens 01 a 03 já estão prontos no site; os prompts deles estão no fim deste arquivo, como referência.

## Configuração no Leonardo AI (igual para todas)

| Campo | Valor |
| --- | --- |
| Modelo | Fotorrealista (ex.: Phoenix ou Lucid Realism) |
| Proporção | **4:3 paisagem** (ex.: 1472 × 1104). O cartão do site é 4:3; se vier quadrada, eu recorto. |
| Estilo / preset | Fotografia / Cinematic, se existir |
| Imagem de referência | Envie `src/assets/menu/burger-01.jpg` (O Clássico, já aprovado) como *Style Reference*, força média, para manter a mesma luz e cor |
| Seed | Use o mesmo *seed* do O Clássico, se ainda tiver |
| Quantidade | 4 variações por prompt; escolha a melhor |
| Prompt negativo | O da seção "Prompt negativo", em **todas** as gerações |

**Cuidados:**
- **Sem marcas:** latas e garrafas não podem ter logo nem texto. Se aparecer algum, gere de novo.
- **Produto inteiro e no centro:** o site corta um pouco das bordas.
- **Item certo:** confira se a foto bate com a descrição. Por exemplo, o Chicken Brasa é de frango, e o Duplo Smash leva duas carnes finas.

---

## Burgers

### 04 · Duplo Smash → `burger-04.jpg`

```
Professional food photography of a double smash burger centered in frame, toasted brioche bun, two thin crispy-edged smashed beef patties, double melted american cheddar dripping, griddled onions, pickle slices, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 05 · Brasa Picante → `burger-05.jpg`

```
Professional food photography of a spicy gourmet burger centered in frame, toasted brioche bun, thick grilled beef patty, melted pepper jack cheese, green jalapeño slices, crispy fried onion strings, orange chipotle mayonnaise dripping, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 06 · Chicken Brasa → `burger-06.jpg`

```
Professional food photography of a crispy fried chicken sandwich centered in frame, toasted brioche bun, golden crunchy breaded chicken thigh, creamy coleslaw, pickle slices, lemon mayonnaise, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

## Combos

### 07 · Combo Clássico → `combo-01.jpg`

```
Professional food photography of a burger combo meal, gourmet cheeseburger with lettuce and tomato in the center, a portion of rustic skin-on potato wedges with rosemary on the left, an unbranded red soda can with condensation on the right, no logos, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 08 · Combo Dupla → `combo-02.jpg`

```
Professional food photography of a meal for two, two gourmet burgers side by side (one cheeseburger, one bacon burger), a large portion of rustic potato wedges between them, two unbranded soda cans with condensation, no logos, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

## Acompanhamentos

### 09 · Batata Rústica → `acomp-01.jpg`

```
Professional food photography of rustic skin-on potato wedges with rosemary and coarse salt in a small black cast-iron skillet, small ramekin of creamy mayonnaise, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 10 · Batata Cheddar & Bacon → `acomp-02.jpg`

```
Professional food photography of rustic potato wedges smothered in creamy melted cheddar sauce, crispy diced bacon and chopped green onion, in a small black cast-iron skillet, cheese pull, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 11 · Onion Rings → `acomp-03.jpg`

```
Professional food photography of a stack of golden beer-battered onion rings, small ramekin of smoky barbecue sauce, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 12 · Nuggets da Casa → `acomp-04.jpg`

```
Professional food photography of eight golden homemade chicken nuggets with crunchy breading, small ramekin of honey mustard sauce, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

## Bebidas

### 13 · Refrigerante lata → `bebida-01.jpg`

```
Professional product photography of three unbranded plain aluminum soda cans (red, green and yellow) covered in water droplets and condensation, ice cubes around, no text, no logos, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 14 · Limonada da Casa → `bebida-02.jpg`

```
Professional drink photography of a tall glass of fresh lemonade with ice cubes, lemon slices and mint leaves, condensation on the glass, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 15 · Milkshake → `bebida-03.jpg`

```
Professional drink photography of a thick chocolate milkshake in a tall glass, topped with whipped cream and chocolate drizzle, red striped straw, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 16 · Água mineral → `bebida-04.jpg`

```
Professional product photography of an unbranded clear glass bottle of mineral water with condensation droplets, no label, no text, ice cubes beside it, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

## Sobremesas

### 17 · Brownie na Brasa → `sobremesa-01.jpg`

```
Professional dessert photography of a warm fudgy chocolate brownie in a small cast-iron skillet, scoop of vanilla ice cream melting on top, glossy chocolate sauce drizzle, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 18 · Churros → `sobremesa-02.jpg`

```
Professional dessert photography of six golden mini churros coated in cinnamon sugar, small ramekin of dulce de leche caramel for dipping, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 19 · Cookie Gigante → `sobremesa-03.jpg`

```
Professional dessert photography of one giant chocolate chip cookie, crispy golden edges, gooey center broken in half showing melted chocolate, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

## Prompt negativo (use em todos)

```
text, letters, logo, watermark, brand, packaging, hands, people, plate, cutlery, cartoon, illustration, 3d render, plastic look, deformed bun, extra patties, floating ingredients, exploded view, oversaturated, blurry subject, low resolution
```

---

## Como colocar as fotos no site

**Opção 1: eu faço.** Baixe as fotos escolhidas, coloque na pasta `referencias/` com o nome do item (ex.: `Duplo Smash.jpg`) e me avise. Eu recorto em 4:3, reduzo para 1000 × 750 e salvo com o nome certo, como fiz com as três primeiras.

**Opção 2: você mesmo.**
1. Recorte em **4:3** com o produto no centro (ideal: 1000 × 750 px).
2. Salve em `src/assets/menu/` com o nome da tabela (ex.: `burger-04.jpg`). Precisa ser `.jpg`.
3. Pronto: com o `npm run dev` rodando, a foto aparece sozinha no cartão, no lugar do ícone. Não precisa mexer em código.
4. Para reduzir o peso (opcional):
   (funciona com imagem quadrada ou 4:3; corta o excesso de cima e de baixo)
   `ffmpeg -i entrada.png -vf "crop=iw:iw*3/4,scale=1000:750" -q:v 4 src/assets/menu/burger-04.jpg`

O texto alternativo (`alt`) de cada foto fica em `src/data/menu.js`. Ajuste se a imagem gerada mostrar algo diferente.

---

## Referência: prompts dos itens já prontos

### 01 · O Clássico → `burger-01.jpg` ✅

```
Professional food photography of a gourmet cheeseburger centered in frame, soft toasted brioche bun with sesame seeds, thick juicy grilled beef patty, melted cheddar cheese dripping down the sides, crisp green lettuce, fresh tomato slice, creamy pinkish house sauce, sitting on a black cast-iron grill grate, roaring orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 02 · Brasa Bacon → `burger-02.jpg` ✅

```
Professional food photography of a gourmet bacon cheeseburger centered in frame, glossy toasted brioche bun, thick juicy grilled beef patty, melted cheddar cheese dripping, several strips of crispy smoky bacon sticking out, sweet caramelized onions, sitting on a black cast-iron grill grate, roaring orange flames and glowing embers in the blurred background, floating sparks and light smoke, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 03 · Verde da Casa (vegetariano) → `burger-03.jpg` ✅

```
Professional food photography of a gourmet vegetarian burger centered in frame, toasted whole grain brioche bun with seeds, grilled plant-based patty with visible char marks, melted white cheese, generous fresh green leaves and arugula, ripe tomato slices, creamy green herb mayonnaise, sitting on a black cast-iron grill grate, soft orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, fresh and appetizing, 85mm lens, commercial advertising photo
```
