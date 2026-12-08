// Dados de pior caso para testar os cartões do cardápio (skill break-ui).
// Usados só em desenvolvimento: ?data=worst | empty | one  (ver DataToggle em main.jsx).
// Valores plausíveis para uma hamburgueria real, não texto aleatório.

export const worstMenu = (demo) => [
  {
    ...demo[1],
    number: '12',
    name: 'Duplo Smash Brasa Defumado com Cheddar Inglês e Jalapeño',
    description:
      'Dois smash burgers de 90 g selados na chapa, cheddar inglês maturado, bacon defumado em lenha de macieira, jalapeño em conserva da casa, cebola roxa, picles de pepino e maionese de alho assado, no pão brioche tostado na manteiga. Acompanha molho barbecue à parte.',
    price: 129.9,
    tag: 'NOVO · EDIÇÃO LIMITADA DE INVERNO',
  },
  {
    ...demo[0],
    number: '7',
    name: 'X',
    description: '',
    price: 9,
    tag: '',
    image: '/imagem-que-nao-existe.jpg',
  },
  {
    ...demo[2],
    number: '103',
    name: 'Cogumelos Shimeji & Shiitake Grelhados (Vegano)',
    description: 'Burger de cogumelos, maionese vegana de ervas, rúcula e tomate confit.',
    price: 42.5,
    tag: 'VEGANO · SEM GLÚTEN · SEM LACTOSE',
    image: undefined,
  },
];

export const pickMenu = (demo, mode) => {
  if (mode === 'worst') return worstMenu(demo);
  if (mode === 'empty') return [];
  if (mode === 'one') return demo.slice(0, 1);
  return demo;
};
