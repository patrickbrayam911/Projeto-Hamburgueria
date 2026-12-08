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

## Prompt negativo (use nos três)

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
