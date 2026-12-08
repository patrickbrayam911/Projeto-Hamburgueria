import { useRef, useState } from 'react';
import Sheet from './Sheet';
import CardImage from '../components/CardImage';
import RollText from '../components/RollText';
import { formatPrice, unitPrice, useCart } from './cart';

// Escolhas iniciais: em grupos de escolha única, a primeira opção já vem marcada.
const initialSelections = (item) =>
  Object.fromEntries(item.options.map(g => [g.id, g.type === 'single' ? [g.choices[0].id] : []]));

export default function ProductDialog({ item, onClose, onAdded }) {
  const cart = useCart();
  const sheet = useRef(null);
  const [selections, setSelections] = useState(() => initialSelections(item));
  const [removed, setRemoved] = useState([]);
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);
  const [dir, setDir] = useState('up'); // sentido em que o número entra ao mudar
  const step = (d) => { setDir(d > 0 ? 'up' : 'down'); setQty(q => Math.min(20, Math.max(1, q + d))); };
  const total = unitPrice(item, selections) * qty;
  const titleId = `produto-${item.id}`;

  const toggle = (group, choiceId) => setSelections(prev => {
    if (group.type === 'single') return { ...prev, [group.id]: [choiceId] };
    const current = prev[group.id];
    return { ...prev, [group.id]: current.includes(choiceId) ? current.filter(id => id !== choiceId) : [...current, choiceId] };
  });

  const submit = (e) => {
    e.preventDefault();
    cart.add({ itemId: item.id, selections, removed, note, qty });
    onAdded?.(qty);
    sheet.current.close();
  };

  return (
    <Sheet ref={sheet} onClose={onClose} labelledBy={titleId}>
      <form className="product" onSubmit={submit}>
        {/* Barra fixa no topo: o botão de fechar (do Sheet) fica sobre ela e nunca cobre o conteúdo. */}
        <div className="product-bar" aria-hidden="true">Monte do seu jeito</div>
        <div className="product-scroll">
          <CardImage src={item.image} alt={item.alt} category={item.category} className="product-image" />
          <div className="product-head">
            {item.tag && <span className="product-tag">{item.tag}</span>}
            <h2 id={titleId}>{item.name}</h2>
            <p>{item.description}</p>
            <strong className="product-price">{formatPrice(item.price)}</strong>
          </div>

          {item.options.map(group => {
            const chosen = selections[group.id];
            const full = group.type === 'multi' && group.max && chosen.length >= group.max;
            return (
              <fieldset className="option-group" key={group.id}>
                <legend>
                  {group.label}
                  <span>{group.type === 'single' ? 'Escolha 1' : `Até ${group.max}`}{group.required ? ' · obrigatório' : ''}</span>
                </legend>
                {group.choices.map(choice => {
                  const checked = chosen.includes(choice.id);
                  return (
                    <label className="option" key={choice.id} data-disabled={(!checked && full) || undefined}>
                      <input
                        type={group.type === 'single' ? 'radio' : 'checkbox'}
                        name={`${item.id}-${group.id}`}
                        checked={checked}
                        disabled={!checked && full}
                        onChange={() => toggle(group, choice.id)}
                      />
                      <span className="option-label">{choice.label}</span>
                      {choice.price ? <span className="option-price">+ {formatPrice(choice.price)}</span> : null}
                    </label>
                  );
                })}
              </fieldset>
            );
          })}

          {item.removable.length > 0 && (
            <fieldset className="option-group">
              <legend>Quer tirar algo?<span>Opcional</span></legend>
              {item.removable.map(ingredient => (
                <label className="option" key={ingredient}>
                  <input
                    type="checkbox"
                    checked={removed.includes(ingredient)}
                    onChange={() => setRemoved(prev => prev.includes(ingredient) ? prev.filter(i => i !== ingredient) : [...prev, ingredient])}
                  />
                  <span className="option-label">Sem {ingredient.toLowerCase()}</span>
                </label>
              ))}
            </fieldset>
          )}

          <label className="field">
            <span>Alguma observação?</span>
            <textarea rows="2" maxLength="140" value={note} onChange={e => setNote(e.target.value)} placeholder="Ex.: cortar ao meio, molho à parte" />
          </label>
        </div>

        <div className="product-footer">
          <div className="stepper" role="group" aria-label="Quantidade">
            <button type="button" onClick={() => step(-1)} disabled={qty <= 1} aria-label="Diminuir quantidade">−</button>
            <output aria-live="polite"><span className="num-roll" key={qty} data-dir={dir}>{qty}</span></output>
            <button type="button" onClick={() => step(1)} disabled={qty >= 20} aria-label="Aumentar quantidade">+</button>
          </div>
          <button type="submit" className="button primary add-button">
            <RollText>Adicionar</RollText><span className="tabular">{formatPrice(total)}</span>
          </button>
        </div>
      </form>
    </Sheet>
  );
}
