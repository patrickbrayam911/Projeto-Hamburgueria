# Prompts para gerar as fotos do cardápio (Leonardo AI)

As três fotos dos cartões precisam parecer **da mesma sessão de fotos** das imagens de referência do projeto (`hamburger.jpeg` e `vistaexplodida.jpeg`): burger centralizado, grelha com chamas e brasas ao fundo, fundo escuro, iluminação dramática.

## Configuração recomendada

| Campo | Valor |
| --- | --- |
| Modelo | Um modelo fotorrealista (ex.: Phoenix ou Lucid Realism) |
| Proporção | **4:3** (paisagem), ex.: 1472 × 1104 ou maior |
| Estilo / preset | Fotografia / Cinematic, se existir |
| Imagem de referência | Envie `hamburger.jpeg` como *Style Reference* (força média) para manter luz e cor |
| Quantidade | 4 variações por prompt; escolha a melhor |

**Dica de consistência:** depois de gerar a melhor imagem do Clássico, reutilize o mesmo *seed* nos outros dois prompts.

---

## 01 · O Clássico → `src/assets/menu/burger-01.jpg`

```
Professional food photography of a gourmet cheeseburger centered in frame, soft toasted brioche bun with sesame seeds, thick juicy grilled beef patty, melted cheddar cheese dripping down the sides, crisp green lettuce, fresh tomato slice, creamy pinkish house sauce, sitting on a black cast-iron grill grate, roaring orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

## 02 · Brasa Bacon → `src/assets/menu/burger-02.jpg`

```
Professional food photography of a gourmet bacon cheeseburger centered in frame, glossy toasted brioche bun, thick juicy grilled beef patty, melted cheddar cheese dripping, several strips of crispy smoky bacon sticking out, sweet caramelized onions, sitting on a black cast-iron grill grate, roaring orange flames and glowing embers in the blurred background, floating sparks and light smoke, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

## 03 · Verde da Casa (vegetariano) → `src/assets/menu/burger-03.jpg`

```
Professional food photography of a gourmet vegetarian burger centered in frame, toasted whole grain brioche bun with seeds, grilled plant-based patty with visible char marks, melted white cheese, generous fresh green leaves and arugula, ripe tomato slices, creamy green herb mayonnaise, sitting on a black cast-iron grill grate, soft orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, fresh and appetizing, 85mm lens, commercial advertising photo
```

## Itens novos do cardápio (sistema de pedidos)

Mesmo estilo e configuração dos três burgers acima (4:3, *Style Reference* com `hamburger.jpeg`, mesmo *seed*). Enquanto a foto não existe, o cartão mostra um ícone provisório; ao salvar o arquivo com o nome indicado em `src/assets/menu/`, ele aparece sozinho (os arquivos são lidos com `import.meta.glob` em `src/data/menu.js`).

### 04 · Duplo Smash → `src/assets/menu/burger-04.jpg`

```
Professional food photography of a double smash burger centered in frame, toasted brioche bun, two thin crispy-edged smashed beef patties, double melted american cheddar dripping, griddled onions, pickle slices, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 05 · Brasa Picante → `src/assets/menu/burger-05.jpg`

```
Professional food photography of a spicy gourmet burger centered in frame, toasted brioche bun, thick grilled beef patty, melted pepper jack cheese, green jalapeño slices, crispy fried onion strings, orange chipotle mayonnaise dripping, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 06 · Chicken Brasa → `src/assets/menu/burger-06.jpg`

```
Professional food photography of a crispy fried chicken sandwich centered in frame, toasted brioche bun, golden crunchy breaded chicken thigh, creamy coleslaw, pickle slices, lemon mayonnaise, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 07 · Combo Clássico → `src/assets/menu/combo-01.jpg`

```
Professional food photography of a burger combo meal, gourmet cheeseburger with lettuce and tomato in the center, a portion of rustic skin-on potato wedges with rosemary on the left, an unbranded red soda can with condensation on the right, no logos, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 08 · Combo Dupla → `src/assets/menu/combo-02.jpg`

```
Professional food photography of a meal for two, two gourmet burgers side by side (one cheeseburger, one bacon burger), a large portion of rustic potato wedges between them, two unbranded soda cans with condensation, no logos, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 09 · Batata Rústica → `src/assets/menu/acomp-01.jpg`

```
Professional food photography of rustic skin-on potato wedges with rosemary and coarse salt in a small black cast-iron skillet, small ramekin of creamy mayonnaise, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 10 · Batata Cheddar & Bacon → `src/assets/menu/acomp-02.jpg`

```
Professional food photography of rustic potato wedges smothered in creamy melted cheddar sauce, crispy diced bacon and chopped green onion, in a small black cast-iron skillet, cheese pull, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 11 · Onion Rings → `src/assets/menu/acomp-03.jpg`

```
Professional food photography of a stack of golden beer-battered onion rings, small ramekin of smoky barbecue sauce, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 12 · Nuggets da Casa → `src/assets/menu/acomp-04.jpg`

```
Professional food photography of eight golden homemade chicken nuggets with crunchy breading, small ramekin of honey mustard sauce, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 13 · Refrigerante lata → `src/assets/menu/bebida-01.jpg`

```
Professional product photography of three unbranded plain aluminum soda cans (red, green and yellow) covered in water droplets and condensation, ice cubes around, no text, no logos, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 14 · Limonada da Casa → `src/assets/menu/bebida-02.jpg`

```
Professional drink photography of a tall glass of fresh lemonade with ice cubes, lemon slices and mint leaves, condensation on the glass, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 15 · Milkshake → `src/assets/menu/bebida-03.jpg`

```
Professional drink photography of a thick chocolate milkshake in a tall glass, topped with whipped cream and chocolate drizzle, red striped straw, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 16 · Água mineral → `src/assets/menu/bebida-04.jpg`

```
Professional product photography of an unbranded clear glass bottle of mineral water with condensation droplets, no label, no text, ice cubes beside it, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 17 · Brownie na Brasa → `src/assets/menu/sobremesa-01.jpg`

```
Professional dessert photography of a warm fudgy chocolate brownie in a small cast-iron skillet, scoop of vanilla ice cream melting on top, glossy chocolate sauce drizzle, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 18 · Churros → `src/assets/menu/sobremesa-02.jpg`

```
Professional dessert photography of six golden mini churros coated in cinnamon sugar, small ramekin of dulce de leche caramel for dipping, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

### 19 · Cookie Gigante → `src/assets/menu/sobremesa-03.jpg`

```
Professional dessert photography of one giant chocolate chip cookie, crispy golden edges, gooey center broken in half showing melted chocolate, sitting on a black cast-iron grill grate, orange flames and glowing embers in the blurred background, floating sparks, dark moody background, dramatic warm rim light, shallow depth of field, ultra detailed texture, appetizing, 85mm lens, commercial advertising photo
```

---

## Prompt negativo (use em todos)

```
text, letters, logo, watermark, brand, packaging, hands, people, plate, cutlery, cartoon, illustration, 3d render, plastic look, deformed bun, extra patties, floating ingredients, exploded view, oversaturated, blurry subject, low resolution
```

---

## Como colocar as imagens no site

1. Baixe as imagens escolhidas.
2. Recorte em **4:3** se precisar. O ideal é 1000 × 750 px ou maior, com o burger no centro: o cartão corta as bordas.
3. Salve **com o mesmo nome** por cima dos provisórios:
   - `src/assets/menu/burger-01.jpg`
   - `src/assets/menu/burger-02.jpg`
   - `src/assets/menu/burger-03.jpg`
4. O `npm run dev` atualiza sozinho. Para reduzir o peso (opcional):
   `ffmpeg -i entrada.png -vf scale=1000:-1 -q:v 4 src/assets/menu/burger-02.jpg`

Os textos alternativos (`alt`) de cada foto estão em `src/main.jsx`, no array `menu`. Ajuste se a imagem gerada mostrar algo diferente da descrição.
