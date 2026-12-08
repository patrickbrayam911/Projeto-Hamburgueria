import { useLayoutEffect, useRef, useState } from 'react';
import CardImage from './CardImage';
import RevealTitle from './RevealTitle';
import RollText from './RollText';
import { categories } from '../data/menu';
import { formatPrice } from '../order/cart';

// Cardápio com abas por categoria (padrão de tabs do WAI-ARIA: setas trocam de aba).
export default function Menu({ items, onSelect, addedId }) {
  const available = categories.filter(c => items.some(i => i.category === c.id));
  const [active, setActive] = useState(available[0]?.id);
  const current = available.some(c => c.id === active) ? active : available[0]?.id;
  const tabs = useRef([]);
  const tablist = useRef(null);
  const firstPill = useRef(true);
  const currentIndex = available.findIndex(c => c.id === current);

  // Indicador laranja que desliza até a aba ativa. Mede a aba de novo quando o tamanho
  // muda (fonte carregando, rotação da tela) e, no celular, rola a lista até a aba.
  useLayoutEffect(() => {
    const list = tablist.current;
    const tab = tabs.current[currentIndex];
    if (!list || !tab) return;
    const place = () => {
      list.style.setProperty('--pill-x', `${tab.offsetLeft}px`);
      list.style.setProperty('--pill-w', `${tab.offsetWidth}px`);
    };
    place();
    if (firstPill.current) {
      firstPill.current = false;
      requestAnimationFrame(() => list.setAttribute('data-ready', ''));
    } else if (list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
    }
    const ro = new ResizeObserver(place);
    ro.observe(list);
    tabs.current.forEach(t => t && ro.observe(t));
    return () => ro.disconnect();
  }, [currentIndex, available.length]);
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
        <div className="menu-tabs-bar">
        <div className="menu-tabs" ref={tablist} role="tablist" aria-label="Categorias do cardápio">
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
                <button type="button" className="card-cta" data-added={item.id === addedId || undefined} onClick={() => onSelect(item)} aria-label={`Adicionar ${item.name}`}>
                  {item.id === addedId
                    ? <span className="cta-swap" key="ok" aria-hidden="true"><svg className="cta-check" viewBox="0 0 16 16"><path d="M3 8.5l3.2 3L13 4.5" /></svg>Na sacola</span>
                    : <span className="cta-swap" key="add" aria-hidden="true"><RollText>Adicionar</RollText><span className="cta-plus">+</span></span>}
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
