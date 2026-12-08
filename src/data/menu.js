// Cardápio demonstrativo da Brasa Burger. Produtos, preços e opções são fictícios.
//
// Fotos: cada item aponta para um arquivo em src/assets/menu/. Se o arquivo ainda não
// existe, o cartão mostra um ícone provisório. Para trocar, gere a foto com o prompt de
// mesmo nome em prompt.md e salve com o nome indicado em `image` — ela aparece sozinha.
const photos = import.meta.glob('../assets/menu/*.jpg', { eager: true, import: 'default' });
const photo = (file) => photos[`../assets/menu/${file}`];

export const categories = [
  { id: 'burgers', label: 'Burgers', title: 'Burgers na brasa' },
  { id: 'combos', label: 'Combos', title: 'Combos' },
  { id: 'acompanhamentos', label: 'Acompanhamentos', title: 'Acompanhamentos' },
  { id: 'bebidas', label: 'Bebidas', title: 'Bebidas' },
  { id: 'sobremesas', label: 'Sobremesas', title: 'Sobremesas' },
];

// Grupos de opções reaproveitados.
const ponto = {
  id: 'ponto', label: 'Ponto da carne', type: 'single', required: true,
  choices: [
    { id: 'ao-ponto', label: 'Ao ponto' },
    { id: 'bem-passado', label: 'Bem passado' },
  ],
};
const adicionais = {
  id: 'adicionais', label: 'Turbine seu burger', type: 'multi', max: 4,
  choices: [
    { id: 'bacon', label: 'Bacon crocante', price: 6 },
    { id: 'cheddar', label: 'Cheddar extra', price: 5 },
    { id: 'ovo', label: 'Ovo na chapa', price: 4 },
    { id: 'cebola', label: 'Cebola caramelizada', price: 4 },
    { id: 'burger', label: 'Burger extra (150 g)', price: 12 },
  ],
};
const refri = {
  id: 'refri', label: 'Sabor do refrigerante', type: 'single', required: true,
  choices: [
    { id: 'cola', label: 'Cola' },
    { id: 'guarana', label: 'Guaraná' },
    { id: 'limao', label: 'Limão' },
    { id: 'zero', label: 'Cola zero' },
  ],
};
const tamanhoBatata = {
  id: 'tamanho', label: 'Tamanho', type: 'single', required: true,
  choices: [
    { id: 'media', label: 'Média (serve 1)' },
    { id: 'grande', label: 'Grande (serve 2)', price: 8 },
  ],
};

const items = [
  // ---------- Burgers ----------
  {
    id: 'classico', category: 'burgers', number: '01', name: 'O Clássico', tag: 'O FAVORITO', price: 32,
    description: 'Pão brioche, burger artesanal, queijo cheddar, alface e nosso molho da casa.',
    image: 'burger-01.jpg', alt: 'Burger com pão de gergelim, cheddar derretido, tomate, alface e molho da casa',
    options: [ponto, adicionais], removable: ['Alface', 'Tomate', 'Molho da casa'],
  },
  {
    id: 'brasa-bacon', category: 'burgers', number: '02', name: 'Brasa Bacon', tag: 'MAIS PEDIDO', price: 38,
    description: 'Burger suculento, cheddar derretido, bacon crocante e cebola caramelizada.',
    image: 'burger-02.jpg', alt: 'Burger com cheddar derretido, bacon crocante e cebola caramelizada',
    options: [ponto, adicionais], removable: ['Cebola caramelizada', 'Bacon'],
  },
  {
    id: 'verde-da-casa', category: 'burgers', number: '03', name: 'Verde da Casa', tag: 'VEGETARIANO', price: 35,
    description: 'Burger vegetal, queijo, folhas frescas, tomate e maionese de ervas.',
    image: 'burger-03.jpg', alt: 'Burger vegetal com queijo, folhas frescas, tomate e maionese de ervas',
    options: [{ ...adicionais, choices: adicionais.choices.filter(c => c.id !== 'bacon' && c.id !== 'burger') }],
    removable: ['Folhas', 'Tomate', 'Maionese de ervas'],
  },
  {
    id: 'duplo-smash', category: 'burgers', number: '04', name: 'Duplo Smash', tag: 'NOVO', price: 42,
    description: 'Dois smash burgers de 90 g selados na chapa, cheddar duplo, cebola na chapa e picles.',
    image: 'burger-04.jpg', alt: 'Burger com dois discos finos de carne, cheddar duplo derretido, cebola e picles',
    options: [adicionais], removable: ['Cebola na chapa', 'Picles'],
  },
  {
    id: 'brasa-picante', category: 'burgers', number: '05', name: 'Brasa Picante', tag: 'APIMENTADO', price: 39,
    description: 'Burger artesanal, queijo pepper jack, jalapeño, cebola crispy e maionese de chipotle.',
    image: 'burger-05.jpg', alt: 'Burger com queijo, jalapeños, cebola crispy e maionese de chipotle',
    options: [ponto, adicionais], removable: ['Jalapeño', 'Cebola crispy'],
  },
  {
    id: 'chicken-brasa', category: 'burgers', number: '06', name: 'Chicken Brasa', price: 34,
    description: 'Sobrecoxa empanada crocante, coleslaw da casa, picles e maionese de limão.',
    image: 'burger-06.jpg', alt: 'Sanduíche de frango empanado crocante com salada de repolho e picles',
    options: [{ ...adicionais, choices: adicionais.choices.filter(c => c.id !== 'burger') }],
    removable: ['Coleslaw', 'Picles'],
  },

  // ---------- Combos ----------
  {
    id: 'combo-classico', category: 'combos', number: '07', name: 'Combo Clássico', tag: 'ECONOMIZE R$ 9', price: 48,
    description: 'O Clássico + batata rústica média + refrigerante lata.',
    image: 'combo-01.jpg', alt: 'Burger clássico com batata rústica e refrigerante',
    options: [ponto, refri, adicionais], removable: ['Alface', 'Tomate', 'Molho da casa'],
  },
  {
    id: 'combo-dupla', category: 'combos', number: '08', name: 'Combo Dupla', tag: 'PARA DOIS', price: 92,
    description: 'O Clássico + Brasa Bacon + batata rústica grande + 2 refrigerantes lata.',
    image: 'combo-02.jpg', alt: 'Dois burgers, porção grande de batata e dois refrigerantes',
    options: [ponto, { ...refri, label: 'Sabor dos refrigerantes' }],
  },

  // ---------- Acompanhamentos ----------
  {
    id: 'batata-rustica', category: 'acompanhamentos', number: '09', name: 'Batata Rústica', price: 18,
    description: 'Batatas com casca, alecrim e sal grosso. Acompanha maionese da casa.',
    image: 'acomp-01.jpg', alt: 'Porção de batatas rústicas com casca e alecrim',
    options: [tamanhoBatata],
  },
  {
    id: 'batata-cheddar-bacon', category: 'acompanhamentos', number: '10', name: 'Batata Cheddar & Bacon', tag: 'PARA DIVIDIR', price: 28,
    description: 'Batata rústica coberta com cheddar cremoso, bacon em cubos e cebolinha.',
    image: 'acomp-02.jpg', alt: 'Batatas cobertas com cheddar cremoso, bacon e cebolinha',
    options: [tamanhoBatata],
  },
  {
    id: 'onion-rings', category: 'acompanhamentos', number: '11', name: 'Onion Rings', price: 22,
    description: 'Anéis de cebola empanados na cerveja, com molho barbecue defumado.',
    image: 'acomp-03.jpg', alt: 'Anéis de cebola empanados e dourados com molho barbecue',
  },
  {
    id: 'nuggets', category: 'acompanhamentos', number: '12', name: 'Nuggets da Casa', price: 21,
    description: '8 nuggets de frango feitos aqui, com molho de mostarda e mel.',
    image: 'acomp-04.jpg', alt: 'Nuggets de frango empanados com molho de mostarda e mel',
  },

  // ---------- Bebidas ----------
  {
    id: 'refrigerante', category: 'bebidas', number: '13', name: 'Refrigerante lata', price: 7,
    description: '350 ml, bem gelado.',
    image: 'bebida-01.jpg', alt: 'Latas de refrigerante geladas',
    options: [refri],
  },
  {
    id: 'limonada', category: 'bebidas', number: '14', name: 'Limonada da Casa', price: 12,
    description: 'Limão espremido na hora, 500 ml.',
    image: 'bebida-02.jpg', alt: 'Copo de limonada com gelo e rodelas de limão',
    options: [{
      id: 'estilo', label: 'Estilo', type: 'single', required: true,
      choices: [{ id: 'tradicional', label: 'Tradicional' }, { id: 'suica', label: 'Suíça (com leite condensado)', price: 3 }],
    }],
  },
  {
    id: 'milkshake', category: 'bebidas', number: '15', name: 'Milkshake', tag: 'CREMOSO', price: 22,
    description: 'Sorvete batido com leite, 400 ml, com chantilly.',
    image: 'bebida-03.jpg', alt: 'Milkshake cremoso com chantilly em copo alto',
    options: [{
      id: 'sabor', label: 'Sabor', type: 'single', required: true,
      choices: [{ id: 'chocolate', label: 'Chocolate' }, { id: 'morango', label: 'Morango' }, { id: 'doce-de-leite', label: 'Doce de leite' }],
    }],
  },
  {
    id: 'agua', category: 'bebidas', number: '16', name: 'Água mineral', price: 5,
    description: '500 ml.',
    image: 'bebida-04.jpg', alt: 'Garrafa de água mineral',
    options: [{
      id: 'gas', label: 'Tipo', type: 'single', required: true,
      choices: [{ id: 'sem-gas', label: 'Sem gás' }, { id: 'com-gas', label: 'Com gás' }],
    }],
  },

  // ---------- Sobremesas ----------
  {
    id: 'brownie', category: 'sobremesas', number: '17', name: 'Brownie na Brasa', tag: 'DA CASA', price: 19,
    description: 'Brownie quente com sorvete de creme e calda de chocolate.',
    image: 'sobremesa-01.jpg', alt: 'Brownie quente com bola de sorvete e calda de chocolate',
  },
  {
    id: 'churros', category: 'sobremesas', number: '18', name: 'Churros', price: 16,
    description: '6 mini churros com açúcar e canela e doce de leite para mergulhar.',
    image: 'sobremesa-02.jpg', alt: 'Mini churros com açúcar e canela e potinho de doce de leite',
  },
  {
    id: 'cookie', category: 'sobremesas', number: '19', name: 'Cookie Gigante', price: 12,
    description: 'Cookie de 120 g com gotas de chocolate, crocante por fora e macio por dentro.',
    image: 'sobremesa-03.jpg', alt: 'Cookie grande com gotas de chocolate',
  },
];

export const menu = items.map(item => ({ ...item, image: photo(item.image), options: item.options ?? [], removable: item.removable ?? [] }));
