import { useRef, useState } from 'react';
import CardImage from './CardImage';
import RevealTitle from './RevealTitle';
import { categories } from '../data/menu';
import { formatPrice } from '../order/cart';

// Cardápio com abas por categoria (padrão de tabs do WAI-ARIA: setas trocam de aba).
export default function Menu({ items, onSelect }) {
  const available = categories.filter(c => items.some(i => i.category === c.id));
  const [active, setActive] = useState(available[0]?.id);
  const current = available.some(c => c.id === active) ? active : available[0]?.id;
  const tabs = useRef([]);
  const visible = items.filter(i => i.category === current);

  const onKeyDown = (e, index) => {
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (index + delta + available.length) % available.length;
    setActive(available[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <section className="menu-section" id="cardapio" aria-labelledby="cardapio-titulo">
      <div className="section-top scrim">
        <div className="eyebrow"><span className="dot" /> Escolha seu favorito</div>
        <RevealTitle id="cardapio-titulo" lines={[{ text: 'O cardápio' }]} />
        <p>Burgers na brasa, combos, acompanhamentos, bebidas e sobremesas. Monte seu pedido do seu jeito.</p>
      </div>

      {items.length === 0 ? (
        <p className="menu-empty">O cardápio está sendo preparado. Volte daqui a pouco.</p>
      ) : <>
        <div className="menu-tabs" role="tablist" aria-label="Categorias do cardápio">
          {available.map((c, i) => (
            <button
              key={c.id}
              ref={el => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`aba-${c.id}`}
              aria-selected={c.id === current}
              aria-controls="painel-cardapio"
              tabIndex={c.id === current ? 0 : -1}
              onClick={() => setActive(c.id)}
              onKeyDown={e => onKeyDown(e, i)}
            >
              {c.label}
              <span className="tab-count">{items.filter(item => item.category === c.id).length}</span>
            </button>
          ))}
        </div>

        <div className="menu-grid" id="painel-cardapio" role="tabpanel" aria-labelledby={`aba-${current}`} key={current}>
          {visible.map((item, i) => (
            <article className="menu-card" key={item.id} style={{ '--i': i }}>
              <div className="card-top"><span>{item.tag}</span><span aria-hidden="true">Nº {item.number}</span></div>
              <CardImage src={item.image} alt={item.alt} category={item.category} />
              <h3>{item.name}</h3>
              <p className="card-description" title={item.description}>{item.description}</p>
              <div className="card-bottom">
                <span className="price">{item.options.some(g => g.choices.some(c => c.price)) ? 'A PARTIR DE' : 'PREÇO'} <strong>{formatPrice(item.price)}</strong></span>
                <button type="button" className="card-cta" onClick={() => onSelect(item)} aria-label={`Adicionar ${item.name}`}>
                  Adicionar <span aria-hidden="true">+</span>
                </button>
              </div>
            </article>
          ))}
        </div>
        <p className="disclaimer">Cardápio, preços e pedidos fictícios: é uma demonstração, nada é cobrado.</p>
      </>}
    </section>
  );
}
